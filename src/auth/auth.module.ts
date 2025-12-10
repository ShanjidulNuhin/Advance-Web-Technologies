import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { PlayerModule } from '../player/player.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { JwtStrategy } from '../player/jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 1. Import Config tools

@Module({
  imports: [
    PlayerModule,
    PassportModule,
    JwtModule.register({
      global: true,
      secret: 'vsabyfyfsyzwkgel', 
      signOptions: { expiresIn: '1h' },
    }),

    // 2. CHANGED: Use forRootAsync instead of forRoot
    // This waits for the .env file to load before starting the Mailer
    MailerModule.forRootAsync({
      imports: [ConfigModule], 
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: 'smtp.gmail.com',
          port: 465,
          ignoreTLS: true,
          secure: true,
          auth: {
            // 3. Use configService.get() to safely read variables
            user: configService.get<string>('PLAYER_Email'),
            pass: configService.get<string>('PLAYER_Email_Pass'),
          },
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}