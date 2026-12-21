import { Controller, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateAuthDto } from './dto/create-user.dto.js';
import { LoginAuthDto } from './dto/login-user.dto.js';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @GrpcMethod('AuthService', 'Register')
  async register(request: CreateAuthDto){
    const { name, password, email } = request;
    return await this.authService.register(name, password, email);
  }
  
  @GrpcMethod('AuthService', 'Login')
  async login(request: LoginAuthDto){
    const { email, password } = request;
    return await this.authService.login(email, password);
  }

  @GrpcMethod('AuthService', 'Me')
  async tokenRequest(request: { user_id: string }) {
    console.log('Received request for user info:', request);
    const { user_id } = request;
    return await this.authService.me(user_id);
  }

}
