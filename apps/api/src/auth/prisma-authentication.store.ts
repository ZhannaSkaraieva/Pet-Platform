import { Injectable } from '@nestjs/common';
import {
  AuthenticationStorage,
  type EmailTokenPurpose,
  type EmailTokenRecord,
  type EmailTokenStore,
  type MagicLinkRecord,
  type MagicLinkStore,
  type MfaStore,
  type OidcStateStore,
  type OidcTransaction,
  type RefreshTokenRecord,
  type RefreshTokenStore,
  type SessionRecord,
  type SessionStore,
  type TotpRecord,
} from '@nestjs/authentication';
import { PrismaService } from '../prisma/prisma.service.js';
// ВАЖНО: поправьте путь под ваш проект (там, где лежит ваш PrismaService).

/** Пакет отдаёт userId строкой, в базе он число: переводим на границе. */
function toDbId(userId: string): number {
  const id = Number(userId);
  if (!Number.isInteger(id)) {
    throw new Error(`Invalid user id: ${userId}`);
  }
  return id;
}

/**
 * Хранит токены обновления, ссылки из писем, MFA и сессии в PostgreSQL через Prisma.
 * Всё, что должно сработать "ровно один раз", решается одним условным запросом
 * (updateMany/deleteMany + проверка count): это безопасно, когда экземпляров API много.
 */
@Injectable()
export class PrismaAuthenticationStore
  implements
    SessionStore,
    RefreshTokenStore,
    MfaStore,
    EmailTokenStore,
    MagicLinkStore,
    OidcStateStore
{
  constructor(
    private readonly prisma: PrismaService,
    storage: AuthenticationStorage,
  ) {
    storage.registerSource({
      sessions: this,
      refreshTokens: this,
      mfa: this,
      emailTokens: this,
      magicLinks: this,
      oidcStates: this,
    });
  }

  // ───────────── Magic links (если включите magicLink) ─────────────

  async saveMagicLink(record: MagicLinkRecord): Promise<void> {
    await this.prisma.authMagicLink.create({
      data: {
        id: record.id,
        email: record.email,
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
        redirectTo: record.redirectTo ?? null,
      },
    });
    await this.prisma.authMagicLink.deleteMany({
      where: { expiresAt: { lte: record.createdAt } },
    });
  }

  async consumeMagicLink(id: string): Promise<MagicLinkRecord | undefined> {
    const row = await this.prisma.authMagicLink.findUnique({ where: { id } });
    if (!row) return undefined;
    // Условно: из двух запросов с одной ссылкой строку удалит только один.
    const { count } = await this.prisma.authMagicLink.deleteMany({
      where: { id },
    });
    if (count !== 1) return undefined;
    const record: MagicLinkRecord = {
      id: row.id,
      email: row.email,
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
    };
    if (row.redirectTo) record.redirectTo = row.redirectTo;
    return record;
  }

  // ───────────── Вход через Google (если включите Google) ─────────────

  async saveOidcState(tx: OidcTransaction): Promise<void> {
    await this.prisma.authOidcLogin.create({
      data: {
        state: tx.state,
        provider: tx.provider,
        codeVerifier: tx.codeVerifier,
        nonce: tx.nonce ?? null,
        redirectTo: tx.redirectTo ?? null,
        linkUserId: tx.link ? toDbId(tx.link.userId) : null,
        linkSessionId: tx.link?.sessionId ?? null,
        createdAt: tx.createdAt,
        expiresAt: tx.expiresAt,
      },
    });
    await this.prisma.authOidcLogin.deleteMany({
      where: { expiresAt: { lte: tx.createdAt } },
    });
  }

  async consumeOidcState(state: string): Promise<OidcTransaction | undefined> {
    const row = await this.prisma.authOidcLogin.findUnique({
      where: { state },
    });
    if (!row) return undefined;
    const { count } = await this.prisma.authOidcLogin.deleteMany({
      where: { state },
    });
    if (count !== 1) return undefined;
    const tx: OidcTransaction = {
      state: row.state,
      provider: row.provider,
      codeVerifier: row.codeVerifier,
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
    };
    if (row.nonce) tx.nonce = row.nonce;
    if (row.redirectTo) tx.redirectTo = row.redirectTo;
    if (row.linkUserId !== null && row.linkSessionId) {
      tx.link = {
        userId: String(row.linkUserId),
        sessionId: row.linkSessionId,
      };
    }
    return tx;
  }

  // ───────────── Sessions (у вас не используются, но пакет их требует) ─────────────

  async getSession(id: string): Promise<SessionRecord | undefined> {
    const row = await this.prisma.authSession.findUnique({ where: { id } });
    return row ? this.toSession(row) : undefined;
  }

  async createSession(record: SessionRecord): Promise<void> {
    await this.prisma.authSession.create({
      data: {
        id: record.id,
        userId: toDbId(record.userId),
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
        lastActiveAt: record.lastActiveAt,
        mfa: record.mfa ?? null,
        metadata: (record.metadata ?? undefined) as never,
      },
    });
    await this.prisma.authSession.deleteMany({
      where: { expiresAt: { lte: record.createdAt } },
    });
  }

  async touchSession(id: string, lastActiveAt: Date): Promise<void> {
    await this.prisma.authSession.updateMany({
      where: { id, lastActiveAt: { lt: lastActiveAt } },
      data: { lastActiveAt },
    });
  }

  async deleteSession(id: string): Promise<boolean> {
    const { count } = await this.prisma.authSession.deleteMany({
      where: { id },
    });
    return count > 0;
  }

  async listUserSessions(userId: string): Promise<SessionRecord[]> {
    const rows = await this.prisma.authSession.findMany({
      where: { userId: toDbId(userId) },
    });
    return rows.map((row) => this.toSession(row));
  }

  async deleteUserSessions(userId: string): Promise<void> {
    await this.prisma.authSession.deleteMany({
      where: { userId: toDbId(userId) },
    });
  }

  private toSession(row: {
    id: string;
    userId: number;
    createdAt: Date;
    expiresAt: Date;
    lastActiveAt: Date;
    mfa: string | null;
    metadata: unknown;
  }): SessionRecord {
    const record: SessionRecord = {
      id: row.id,
      userId: String(row.userId),
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
      lastActiveAt: row.lastActiveAt,
    };
    if (row.mfa) record.mfa = row.mfa as SessionRecord['mfa'];
    if (row.metadata) record.metadata = row.metadata as Record<string, unknown>;
    return record;
  }

  // ───────────── Refresh tokens ─────────────

  async getRefreshToken(id: string): Promise<RefreshTokenRecord | undefined> {
    const row = await this.prisma.authRefreshToken.findUnique({
      where: { id },
    });
    if (!row) return undefined;
    const record: RefreshTokenRecord = {
      id: row.id,
      familyId: row.familyId,
      userId: String(row.userId),
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
      familyExpiresAt: row.familyExpiresAt,
    };
    if (row.usedAt) record.usedAt = row.usedAt;
    if (row.claims) record.claims = row.claims as Record<string, unknown>;
    return record;
  }

  async saveRefreshToken(record: RefreshTokenRecord): Promise<void> {
    await this.prisma.authRefreshToken.create({
      data: {
        id: record.id,
        familyId: record.familyId,
        userId: toDbId(record.userId),
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
        familyExpiresAt: record.familyExpiresAt,
        usedAt: record.usedAt ?? null,
        claims: (record.claims ?? undefined) as never,
      },
    });
    await this.prisma.authRefreshToken.deleteMany({
      where: { familyExpiresAt: { lte: record.createdAt } },
    });
  }

  async markRefreshTokenUsed(id: string, at: Date): Promise<boolean> {
    // Условно: из двух одновременных обновлений одним токеном строку обновит только одно.
    const { count } = await this.prisma.authRefreshToken.updateMany({
      where: { id, usedAt: null },
      data: { usedAt: at },
    });
    return count === 1;
  }

  async revokeRefreshTokenFamily(familyId: string): Promise<void> {
    await this.prisma.authRefreshToken.updateMany({
      where: { familyId },
      data: { revoked: true },
    });
  }

  async isRefreshTokenFamilyRevoked(familyId: string): Promise<boolean> {
    const found = await this.prisma.authRefreshToken.findFirst({
      where: { familyId, revoked: true },
      select: { id: true },
    });
    return found !== null;
  }

  async revokeUserRefreshTokens(userId: string): Promise<void> {
    await this.prisma.authRefreshToken.updateMany({
      where: { userId: toDbId(userId) },
      data: { revoked: true },
    });
  }

  // ───────────── MFA (двухфакторка; у вас не включена, но пакет читает её при выдаче токена) ─────────────

  async getTotp(userId: string): Promise<TotpRecord | undefined> {
    const row = await this.prisma.authMfaAuthenticator.findUnique({
      where: { userId: toDbId(userId) },
    });
    if (!row) return undefined;
    const record: TotpRecord = { secret: row.secret, confirmed: row.confirmed };
    if (row.pendingSecret) record.pendingSecret = row.pendingSecret;
    if (row.lastUsedStep !== null) record.lastUsedStep = row.lastUsedStep;
    return record;
  }

  async saveTotp(userId: string, record: TotpRecord | null): Promise<void> {
    const id = toDbId(userId);
    if (!record) {
      await this.prisma.authMfaAuthenticator.deleteMany({
        where: { userId: id },
      });
      return;
    }
    const existing = await this.prisma.authMfaAuthenticator.findUnique({
      where: { userId: id },
    });
    // Шаг никогда не уменьшаем.
    const step = Math.max(
      existing?.lastUsedStep ?? -1,
      record.lastUsedStep ?? -1,
    );
    const values = {
      secret: record.secret,
      confirmed: record.confirmed,
      pendingSecret: record.pendingSecret ?? null,
      lastUsedStep: step < 0 ? null : step,
    };
    await this.prisma.authMfaAuthenticator.upsert({
      where: { userId: id },
      create: { userId: id, ...values },
      update: values,
    });
  }

  async claimTotpStep(userId: string, step: number): Promise<boolean> {
    const { count } = await this.prisma.authMfaAuthenticator.updateMany({
      where: {
        userId: toDbId(userId),
        OR: [{ lastUsedStep: null }, { lastUsedStep: { lt: step } }],
      },
      data: { lastUsedStep: step },
    });
    return count === 1;
  }

  async saveRecoveryCodes(userId: string, hashes: string[]): Promise<void> {
    const id = toDbId(userId);
    const unique = [...new Set(hashes)].map((codeHash) => ({
      userId: id,
      codeHash,
    }));
    await this.prisma.$transaction([
      this.prisma.authMfaRecoveryCode.deleteMany({ where: { userId: id } }),
      this.prisma.authMfaRecoveryCode.createMany({ data: unique }),
    ]);
  }

  async consumeRecoveryCode(userId: string, hash: string): Promise<boolean> {
    const { count } = await this.prisma.authMfaRecoveryCode.deleteMany({
      where: { userId: toDbId(userId), codeHash: hash },
    });
    return count === 1;
  }

  countRecoveryCodes(userId: string): Promise<number> {
    return this.prisma.authMfaRecoveryCode.count({
      where: { userId: toDbId(userId) },
    });
  }

  async recordMfaFailure(
    userId: string,
    windowMs: number,
    now: number,
  ): Promise<number> {
    await this.prisma.authMfaFailure.create({
      data: { userId: toDbId(userId), failedAt: new Date(now) },
    });
    const failures = await this.countMfaFailures(userId, windowMs, now);
    await this.prisma.authMfaFailure.deleteMany({
      where: { failedAt: { lte: new Date(now - windowMs) } },
    });
    return failures;
  }

  countMfaFailures(
    userId: string,
    windowMs: number,
    now: number,
  ): Promise<number> {
    return this.prisma.authMfaFailure.count({
      where: {
        userId: toDbId(userId),
        failedAt: { gt: new Date(now - windowMs) },
      },
    });
  }

  async clearMfaFailures(userId: string): Promise<void> {
    await this.prisma.authMfaFailure.deleteMany({
      where: { userId: toDbId(userId) },
    });
  }

  // ───────────── Ссылки из писем (подтверждение почты, сброс пароля) ─────────────

  async saveEmailToken(record: EmailTokenRecord): Promise<void> {
    await this.prisma.authEmailToken.create({
      data: {
        id: record.id,
        purpose: record.purpose,
        userId: toDbId(record.userId),
        email: record.email,
        fingerprint: record.fingerprint ?? null,
        createdAt: record.createdAt,
        expiresAt: record.expiresAt,
      },
    });
    await this.prisma.authEmailToken.deleteMany({
      where: { expiresAt: { lte: record.createdAt } },
    });
  }

  async consumeEmailToken(
    id: string,
    purpose: EmailTokenPurpose,
  ): Promise<EmailTokenRecord | undefined> {
    const row = await this.prisma.authEmailToken.findFirst({
      where: { id, purpose },
    });
    if (!row) return undefined;
    // Условно: из двух запросов с одной ссылкой строку удалит только один, он и получит запись.
    const { count } = await this.prisma.authEmailToken.deleteMany({
      where: { id, purpose },
    });
    if (count !== 1) return undefined;
    const record: EmailTokenRecord = {
      id: row.id,
      purpose: row.purpose as EmailTokenPurpose,
      userId: String(row.userId),
      email: row.email,
      createdAt: row.createdAt,
      expiresAt: row.expiresAt,
    };
    if (row.fingerprint) record.fingerprint = row.fingerprint;
    return record;
  }

  async deleteUserEmailTokens(
    userId: string,
    purpose: EmailTokenPurpose,
  ): Promise<void> {
    await this.prisma.authEmailToken.deleteMany({
      where: { userId: toDbId(userId), purpose },
    });
  }
}
