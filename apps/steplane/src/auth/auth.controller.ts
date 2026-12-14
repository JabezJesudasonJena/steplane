import {
  Body, ConflictException, Controller, Get, Post, OnModuleInit, Inject
} from '@nestjs/common'
import type {ClientGrpc} from '@nestjs/microservices'
import { Observable, firstValueFrom } from 'rxjs'
import {status} from '@grpc/grpc-js';



interface AuthServiceClient {
  register(data: {username:string; passhash:string}): Observable<{token:string}>;
}


@Controller('auth')
export class AuthController implements OnModuleInit {
  private authService: AuthServiceClient;

  constructor(
    @Inject('AUTH_PACKAGE') private readonly client: ClientGrpc
  ) {}

  onModuleInit() {
    this.authService = this.client.getService<AuthServiceClient>('AuthService');
  }


  @Post('register')
  async regsiter(@Body() body: {username:string; password:string}) {
    try {
      return await firstValueFrom(this.authService.register({username: body.username, passhash: body.password}));
    } catch (err: any) {
      if (err.code === status.ALREADY_EXISTS) {
        throw new ConflictException('Username already exists');
      }
    }
  }
}