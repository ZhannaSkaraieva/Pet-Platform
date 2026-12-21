import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  Redirect,
  UnauthorizedException,
} from '@nestjs/common';
import {
  EmailVerificationService,
  CurrentUser,
  PasswordResetService,
  OidcService,
  Public as AuthPublic,
  TokenService,
} from '@nestjs/authentication';
import { SignUpDto } from './dto/sign-up.dto.js';
import { AuthService } from './auth.service.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { RegisteredDto } from './dto/registered.dto.js';
import { VerifyTokenDto } from './dto/verify-token.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { EmailDto } from './dto/email.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';

//POST /auth/sign-up,POST /auth/sign-in
//POST /auth/email/verify,POST /auth/email/verification
//GET /auth/oidc/google/login,GET /auth/oidc/google/callback
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authservice: AuthService,
    private readonly emailVerificationService: EmailVerificationService,
    private readonly passwordResetService: PasswordResetService,
    private readonly oidcService: OidcService,
    private readonly tokenService: TokenService,
  ) {}

  @AuthPublic()
  @Post('sign-up')
  @HttpCode(202)
  async signUp(@Body() dto: SignUpDto) {
    const user = await this.authservice.signUp(dto);
    // The link in this email proves the customer owns the address.
    const result = await this.emailVerificationService.send({
      id: String(user.id),
      email: user.email,
    });
    return {
      message: 'Verification email sent',
      email: user.email,
      expiresAt: result.expiresAt,
    };
  }

  @AuthPublic()
  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body() dto: SignInDto) {
    const user = await this.authservice.signIn(dto);
    return this.tokenService.issue(String(user.id), {
      method: 'password',
      claims: { amr: ['pwd'] },
    });
  }

  @AuthPublic()
  @Post('refresh')
  @HttpCode(200)
  refresh(@Body('refreshToken') refreshToken: string) {
    return this.tokenService.refresh(refreshToken);
  }

  // Called by the page the link opens, which POSTs the token from its URL.
  // must be public because the user is not signed in yet
  @AuthPublic()
  @Post('email/verify')
  @HttpCode(200)
  async verify(@Body() dto: VerifyTokenDto) {
    const verified = await this.emailVerificationService.verify(dto.token);
    if (!verified) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { email: verified.email, isVerified: true };
  }

  // "Send the link again", to the signed-in customer's current address.
  @ApiBearerAuth()
  @Post('email/verification')
  @HttpCode(202)
  async resend(@CurrentUser() user: RegisteredDto) {
    if (user.isVerified) {
      throw new ConflictException('Email address already verified');
    }
    await this.emailVerificationService.send({
      id: String(user.id),
      email: user.email,
    });
  }

  @AuthPublic()
  @Post('password/forgot')
  @HttpCode(202)
  async forgot(@Body() dto: EmailDto) {
    await this.passwordResetService.request(dto.email);
  }

  // Called by the page the link opens, with the token from its URL and the new password.
  @AuthPublic()
  @Post('password/reset')
  @HttpCode(200)
  async reset(@Body() dto: ResetPasswordDto) {
    const result = await this.passwordResetService.reset(
      dto.token,
      dto.password,
    );
    if (!result) {
      throw new BadRequestException('Invalid or expired link');
    }
    return { success: true };
  }

  // "Sign in with Google" links here. With ?link=true, "Connect Google"
  // links the Google account to the signed-in customer instead.
  @AuthPublic()
  @Get('oidc/:provider/login')
  @Redirect()
  login(
    @Param('provider') provider: string,
    @Query('redirectTo') redirectTo?: string,
    @Query('link') link?: string,
  ) {
    return this.oidcService.start(provider, {
      redirectTo,
      link: link === 'true',
    });
  }

  // Where Google sends the browser back.
  @AuthPublic()
  @Get('oidc/:provider/callback')
  @Redirect()
  callback(
    @Param('provider') provider: string,
    @Query() query: Record<string, string>,
  ) {
    return this.oidcService.finish(provider, query);
  }
}
