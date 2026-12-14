import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AuthModule } from './auth.module.js';
import { join } from 'node:path';

async function bootstrap() {  
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AuthModule, {
    transport: Transport.GRPC,
    options: {
      package: 'auth',
      protoPath: join(process.cwd(), 'libs/proto/src/grpc/auth.proto'),
      url: '0.0.0.0:50051',
    },
  });

  await app.listen();
}
await bootstrap();
