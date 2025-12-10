import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PlayerService } from '../player/player.service';
import * as bcrypt from 'bcrypt';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class AuthService {
  constructor(
    private playerService: PlayerService,
    private jwtService: JwtService,
    private mailerService: MailerService
  ) {}

  async signIn(username: string, pass: string): Promise<any> {
    let user;
    try {
        // This now searches inside the 'players1' table
        const result = await this.playerService.getUserByUsername(username);
        user = result.data;
    } catch (e) {
        console.log("LOGIN FAIL: User not found in 'players1' table."); 
        throw new UnauthorizedException('Invalid credentials');
    }

    // Verify Password
    const isMatch = await bcrypt.compare(pass, user.password);
    
    if (!isMatch) {
      console.log(`LOGIN FAIL: Password incorrect for user ${username}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, username: user.name };
    
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // ... inside AuthService class ...

 // ... inside AuthService class ...

  async sendUserEmail(email: string) {
    await this.mailerService.sendMail({
      to: email, 
      subject: 'Test Email from NestJS',
      text: 'This player is added',
    });
    return { message: 'Email sent successfully!' };
  }
}