import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { Transport, ClientsModule } from '@nestjs/microservices';
import { join } from 'node:path';


@Module({

  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'auth',
          protoPath: join(process.cwd(), 'libs/proto/src/grpc/auth.proto'),
          url: process.env.AUTH_GRPC_URL || 'localhost:50051',
        }
      }
    ])
  ],

  controllers: [AuthController]
})
export class AuthModule {}
