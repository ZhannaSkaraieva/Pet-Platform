import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import { RegisteredUser } from '../interface/auth.interface.js';
import { AuthService } from '../auth.service.js';

@Injectable()
export class JwtAuth extends JwtBearerProvider<RegisteredUser> {
  constructor(
    private readonly authService: AuthService,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the `accessToken` options.
    super({ realm: 'pet-platform' });
    // Second in the chain, after SessionAuth (order 0).
    // Провайдер один, поэтому order не нужен (по умолчанию 0)
    registry.registerProvider(this);
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  // Вызывается после проверки подписи и claims.
  // null (пользователь удалён) отклоняет токен.
  validate({ sub }: JwtClaims) {
    const id = Number(sub);
    return Number.isInteger(id) ? this.authService.findById(id) : null;
  }
}
