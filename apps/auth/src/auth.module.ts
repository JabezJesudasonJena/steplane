import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {AuthController} from './auth.controller.js';
import { DatabaseModule } from '@app/database/database.module.js';
import {JwtStrategy} from './jwt.strategy.js';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    DatabaseModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret',
      signOptions: { expiresIn: '1h' },
    }) 
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
})
export class AuthModule {}