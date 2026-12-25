-- DropForeignKey
ALTER TABLE "Appointment" DROP CONSTRAINT "Appointment_businessId_fkey";

-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_businessId_fkey";

-- AlterTable
ALTER TABLE "Appointment" ALTER COLUMN "businessId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "auth_sessions" (
    "id" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "lastActiveAt" TIMESTAMP(3) NOT NULL,
    "mfa" TEXT,
    "metadata" JSONB,

    CONSTRAINT "auth_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auth_refresh_tokens" (
    "id" TEXT NOT NULL,
    "familyId" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "familyExpiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "revoked" BOOLEAN NOT NULL DEFAULT false,
    "claims" JSONB,

    CONSTRAINT "auth_refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auth_mfa_authenticators" (
    "userId" INTEGER NOT NULL,
    "secret" TEXT NOT NULL,
    "confirmed" BOOLEAN NOT NULL,
    "pendingSecret" TEXT,
    "lastUsedStep" INTEGER,

    CONSTRAINT "auth_mfa_authenticators_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "auth_mfa_recovery_codes" (
    "userId" INTEGER NOT NULL,
    "codeHash" TEXT NOT NULL,

    CONSTRAINT "auth_mfa_recovery_codes_pkey" PRIMARY KEY ("userId","codeHash")
);

-- CreateTable
CREATE TABLE "auth_mfa_failures" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "failedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "auth_mfa_failures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auth_magic_links" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "redirectTo" TEXT,

    CONSTRAINT "auth_magic_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auth_oidc_logins" (
    "state" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "codeVerifier" TEXT NOT NULL,
    "nonce" TEXT,
    "redirectTo" TEXT,
    "linkUserId" INTEGER,
    "linkSessionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "auth_oidc_logins_pkey" PRIMARY KEY ("state")
);

-- CreateTable
CREATE TABLE "auth_email_tokens" (
    "id" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "fingerprint" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "auth_email_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "auth_sessions_userId_idx" ON "auth_sessions"("userId");

-- CreateIndex
CREATE INDEX "auth_sessions_expiresAt_idx" ON "auth_sessions"("expiresAt");

-- CreateIndex
CREATE INDEX "auth_refresh_tokens_familyId_idx" ON "auth_refresh_tokens"("familyId");

-- CreateIndex
CREATE INDEX "auth_refresh_tokens_userId_idx" ON "auth_refresh_tokens"("userId");

-- CreateIndex
CREATE INDEX "auth_refresh_tokens_familyExpiresAt_idx" ON "auth_refresh_tokens"("familyExpiresAt");

-- CreateIndex
CREATE INDEX "auth_mfa_failures_userId_failedAt_idx" ON "auth_mfa_failures"("userId", "failedAt");

-- CreateIndex
CREATE INDEX "auth_mfa_failures_failedAt_idx" ON "auth_mfa_failures"("failedAt");

-- CreateIndex
CREATE INDEX "auth_magic_links_expiresAt_idx" ON "auth_magic_links"("expiresAt");

-- CreateIndex
CREATE INDEX "auth_oidc_logins_expiresAt_idx" ON "auth_oidc_logins"("expiresAt");

-- CreateIndex
CREATE INDEX "auth_email_tokens_userId_purpose_idx" ON "auth_email_tokens"("userId", "purpose");

-- CreateIndex
CREATE INDEX "auth_email_tokens_expiresAt_idx" ON "auth_email_tokens"("expiresAt");

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE SET NULL ON UPDATE CASCADE;
