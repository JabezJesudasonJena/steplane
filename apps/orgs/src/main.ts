import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { OrgsModule } from './orgs.module.js';
import { join } from 'node:path';

async function bootstrap() {  
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(OrgsModule, {
    transport: Transport.GRPC,
    options: {
      package: 'orgs',
      protoPath: join(process.cwd(), 'libs/proto/src/grpc/orgs.proto'),
      url: '0.0.0.0:50052',
    },
  });

  await app.listen();
}
await bootstrap();
