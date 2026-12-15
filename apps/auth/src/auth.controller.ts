import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { GrpcMethod } from '@nestjs/microservices';
import { CreateAuthDto } from './dto/create-user.dto.js';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @GrpcMethod('AuthService', 'Register')
  async register(request: CreateAuthDto){
    const { name, passhash, email } = request;
    return await this.authService.register(name, passhash, email);
  }
}
