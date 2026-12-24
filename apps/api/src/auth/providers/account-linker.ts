import {
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import {
  AuthenticationRegistry,
  OidcAccountResolver,
  type OAuthTokens,
  type OidcProfile,
  type OidcResolveContext,
} from '@nestjs/authentication';
import { AuthService } from '../auth.service.js';
import { normalizeEmailString } from '../../users/dto/normalize-email.js';

@Injectable()
export class AccountLinker extends OidcAccountResolver {
  constructor(
    private readonly authService: AuthService,
    registry: AuthenticationRegistry,
  ) {
    super();
    //registry.registerHandler('oidc', this);
    if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
      registry.registerHandler('oidc', this);
    }
  }

  async resolveUser(
    profile: OidcProfile,
    _tokens: OAuthTokens,
    { linkTo }: OidcResolveContext,
  ) {
    const linked = await this.authService.findByIdentity(
      profile.provider,
      profile.subject,
    );

    // "Connect Google" from the account page: link to the signed-in customer.
    if (linkTo) {
      if (linked && String(linked.id) !== linkTo.id) {
        throw new ConflictException(
          'This Google account belongs to another customer',
        );
      }
      const linkedUser = await this.authService.linkIdentity(
        Number(linkTo.id),
        profile.provider,
        profile.subject,
      );
      return linkedUser ? { id: String(linkedUser.id) } : null;
    }

    // A returning Google account: sign in the user it is linked to.
    if (linked) {
      return { id: String(linked.id) };
    }

    // First visit. Trust only an address Google verified, or anyone could
    // claim any account.
    if (!profile.email || !profile.emailVerified) {
      return null; // 403
    }
    const email = normalizeEmailString(profile.email);
    const existing = await this.authService.findByEmail(email);
    if (!existing) {
      const created = await this.authService.createVerifiedUser(email);
      const createdLinked = await this.authService.linkIdentity(
        created.id,
        profile.provider,
        profile.subject,
      );
      return createdLinked ? { id: String(createdLinked.id) } : null;
    }
    // Link by email only if the account's owner proved the address to us too.
    // Otherwise whoever signed up with it, with a password of their choosing,
    // would share the account with the customer.
    if (!existing.isVerified) {
      throw new ForbiddenException(
        'Sign in with your password, then connect Google from your account',
      );
    }
    const existingLinked = await this.authService.linkIdentity(
      existing.id,
      profile.provider,
      profile.subject,
    );
    return existingLinked ? { id: String(existingLinked.id) } : null;
  }
}
