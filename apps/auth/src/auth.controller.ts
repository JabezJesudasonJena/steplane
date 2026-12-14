import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @GrpcMethod('AuthService', 'RegisterRequest')
  async register(request: { username: string; password: string }): Promise<{ token: string }> {
    const { username, password } = request;
    const token = await this.authService.register(username, password);
    return { token };
  } 
}
