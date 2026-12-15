import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Inject,
  InternalServerErrorException,
  OnModuleInit,
  Post,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { firstValueFrom, Observable } from 'rxjs';

class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

interface AuthServiceClient {
  register(data: {
    name: string;
    email: string;
    passhash: string;
  }): Observable<{ userId: string; accessToken: string }>;
}

@Controller('auth')
export class AuthController implements OnModuleInit {
  private authService: AuthServiceClient;

  constructor(
    @Inject('AUTH_PACKAGE') private readonly client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.authService =
      this.client.getService<AuthServiceClient>('AuthService');
  }

  @Post('register')
  async register(@Body() body: RegisterDto) {
    try {
      return await firstValueFrom(
        this.authService.register({
          name: body.name,
          email: body.email,
          passhash: body.password,
        }),
      );
    } catch (err: any) {
      if (err?.code === status.ALREADY_EXISTS) {
        throw new ConflictException(err.details || 'Email already exists');
      }
      if (err?.code === status.INVALID_ARGUMENT) {
        throw new BadRequestException(err.details || 'Invalid registration data');
      }
      throw new InternalServerErrorException(
        err?.details || 'Failed to register user',
      );
    }
  }
}