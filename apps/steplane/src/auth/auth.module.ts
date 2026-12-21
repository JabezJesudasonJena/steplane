import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { Transport, ClientsModule } from '@nestjs/microservices';
import { join } from 'node:path';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy.js';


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
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret',
      signOptions: { expiresIn: '1h' },
    })
  ],

  controllers: [AuthController],
  providers: [JwtStrategy],
})
export class AuthModule {}
