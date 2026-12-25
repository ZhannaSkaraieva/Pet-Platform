import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthenticationModule, google } from '@nestjs/authentication';
import {
  FileTemplateEngine,
  LogMailTransport,
  MailModule,
  SmtpTransport,
} from '@nestjs/mail';
import { join } from 'node:path';
import { ProfilesModule } from './profiles/profiles.module.js';
import { PetsModule } from './pets/pets.module.js';
import { PostsModule } from './posts/posts.module.js';
import { TitlesModule } from './titles/titles.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { BusinessModule } from './business/business.module.js';
import { MedicalProfileModule } from './medicalprofile/medicalprofile.module.js';
import { ImmunizationModule } from './immunization/immunization.module.js';
import { AllergieModule } from './allergie/allergie.module.js';
import { PetdocumentsModule } from './petdocuments/petdocuments.module.js';
import { AchievementModule } from './achievement/achievement.module.js';
import { EventModule } from './event/event.module.js';
import { fileURLToPath } from 'node:url';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'api',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MailModule.forRootAsync({
      useFactory: () => ({
        // Your provider in production. In development, each email (links
        // included) is printed to the log.
        transport: process.env.SMTP_URL
          ? new SmtpTransport({ url: process.env.SMTP_URL })
          : new LogMailTransport(),
        // The emails' HTML: the templates in mail/templates, next to this file
        templates: new FileTemplateEngine({
          dir: join(
            fileURLToPath(new URL('./auth/mail/templates', import.meta.url)),
          ),
        }),
        from: 'Accounts <tailwag720@gmail.com>',
      }),
    }),
    AuthenticationModule.forRootAsync({
      useFactory: () => ({
        emailVerification: {
          url: `${process.env.APP_URL}/verify-email`,
        },
        passwordReset: {
          url: `${process.env.APP_URL}/password-reset`,
        },

        oidc:
          process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
            ? {
                callbackUrl: `${process.env.API_URL}/auth/oidc/:provider/callback`,
                providers: {
                  google: google({
                    clientId: process.env.GOOGLE_CLIENT_ID,
                    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                  }),
                },
              }
            : undefined,
        accessToken: {
          key: process.env.JWT_SECRET!,
          issuer: 'https://api.example.com',
          audience: 'mobile-app',
          ttl: '12h',
        },
      }),
    }),

    UsersModule,
    AuthModule,
    ProfilesModule,
    PetsModule,
    PostsModule,
    TitlesModule,
    AppointmentsModule,
    MedicalProfileModule,
    BusinessModule,
    EventModule,
    ImmunizationModule,
    AllergieModule,
    PetdocumentsModule,
    AchievementModule,
    EventModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
