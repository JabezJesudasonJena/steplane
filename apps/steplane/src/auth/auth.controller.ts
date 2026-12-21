import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Inject,
  InternalServerErrorException,
  OnModuleInit,
  Post,
  Get,
  UseGuards,
  Headers,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { firstValueFrom, Observable } from 'rxjs';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';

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

class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

class MeDto {
  @IsString()
  @IsNotEmpty()
  user_id: string;
}

interface AuthServiceClient {
  register(data: {
    name: string;
    email: string;
    password: string;
  }): Observable<{ userId: string; accessToken: string }>
  login(data: {
    email: string;
    password: string;
  }): Observable<{accessToken: string }>
  me(data: {
    user_id: string;
  }): Observable<{ userId: string; email: string }>
}

@Controller('auth')
export class AuthController implements OnModuleInit {
  private authService: AuthServiceClient;

  constructor(
    @Inject('AUTH_PACKAGE') private readonly client: ClientGrpc,
    private readonly jwtService: JwtService,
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
          password: body.password,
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


  @Post('login')
  async login(@Body() body: LoginDto) {
    // console.log('Login request received:', body);
    // console.log("password:", body.password);
    try {
      return await firstValueFrom(
        this.authService.login({
          email: body.email,
          password: body.password,
        }),
      );
    } catch (err: any) {
      if (err?.code === status.NOT_FOUND) {
        throw new BadRequestException(err.details || 'Invalid credentials');
      }
      throw new InternalServerErrorException(
        err?.details || 'Failed to login user',
      );
    }
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async me(@Headers('authorization') authorization: string) {
    const token = authorization?.split(' ')[1];
    if (!token || token.trim() === '' || token.startsWith('Bearer ') === false) {
      throw new BadRequestException('Authorization header is missing or invalid');
    }

    const user = await this.jwtService.verifyAsync(token, {
      secret: process.env.JWT_SECRET || 'secret',
    });

    console.log('Decoded user from token:', user);
    try {
      return await firstValueFrom(
        this.authService.me({
          user_id: user.id,
        }),
      );
    } catch( err: any){
      if (err?.code === status.NOT_FOUND) {
        throw new BadRequestException(err.details || 'User not found');
      }
    }
  }




}