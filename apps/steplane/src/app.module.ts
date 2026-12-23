import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { OrgsModule } from './orgs/orgs.module.js';

@Module({
  imports: [AuthModule, OrgsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
