import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envs } from './config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { RpcCustomExceptionFilter } from './common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {

  const logger = new Logger('Main');

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('/api')

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true
    })
  );

  const config = new DocumentBuilder()
    .setTitle('Orders API')
    .setDescription('Just a simple microservices ecosystem.')
    .setVersion('1.0')
    .addTag('Products', 'Catálogo de productos')
    .addTag('Orders', 'Gestión de órdenes')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory)

  app.useGlobalFilters(new RpcCustomExceptionFilter())
  await app.listen(envs.port);

  

  logger.log(`Running in port ${envs.port}`);
}
void bootstrap();
