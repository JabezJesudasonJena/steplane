import { Module } from '@nestjs/common';
import { OrgsController } from './orgs.controller.js';
import { OrgsService } from './orgs.service.js';
import { DatabaseModule } from '@app/database/database.module.js';
import { JwtStrategy } from '@app/jwt/jwt.strategy.js';
import { JwtModule } from '@nestjs/jwt';


@Module({
  imports: [
    DatabaseModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret',
      signOptions: { expiresIn: '1h' },
    })
  ],
  controllers: [OrgsController],
  providers: [OrgsService, JwtStrategy],
})
export class OrgsModule {}
