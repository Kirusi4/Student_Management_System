import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) { }

  // Register
  @Post('register')
  register(@Body() data: any) {
    return this.service.register(data);
  }

  @Post('login')
  async login(@Body() body: any) {
    const result = await this.service.login(body.email, body.password);
    if (!result) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return result;
  }
}
