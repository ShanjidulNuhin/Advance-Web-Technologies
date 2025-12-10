import { Body, Controller, Post, HttpCode, HttpStatus, UseGuards, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import type { Response } from 'express'; // Import Express Response

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: Record<string, any>, @Res({ passthrough: true }) res: Response) {
    // 1. Get the token from the service
    const jwt = await this.authService.signIn(signInDto.name, signInDto.password);
    
    // 2. Set the Cookie (This is what you were missing!)
    res.cookie('access_token', jwt.access_token, {
      httpOnly: true,
      secure: false, // Keep false for localhost. Set true for https.
      sameSite: 'lax',
      maxAge: 3600000, // 1 hour
    });

    return { message: 'Login successful', token: jwt.access_token };
  }

  // ... keep your other routes like send-mail ...
  @UseGuards(AuthGuard('jwt')) 
  @Post('send-mail')
  sendMail(@Body() body: { email: string }) {
    return this.authService.sendUserEmail(body.email);
  }
}