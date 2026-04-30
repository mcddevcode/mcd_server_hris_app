import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { ValidationFilter } from './common/validation/validation.filter';
import { PrismaFilter } from './common/prisma/prisma.filter';
import { ThrottlerFilter } from './common/guard/throttler.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .addBearerAuth()
    .setTitle('HRIS API')
    .setDescription(
      'HRIS API (Human Resource Information System API) adalah antarmuka berbasis RESTful yang dirancang untuk mengelola dan memproses data sumber daya manusia dalam suatu organisasi. API ini mendukung berbagai fitur inti HR seperti manajemen karyawan, absensi, cuti, penggajian, dan laporan kehadiran.',
    )
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config, {});
  SwaggerModule.setup('doc', app, documentFactory, {
    swaggerOptions: {
      filter: true,
      displayRequestDuration: true,
      displayOperationId: true,
      persistAuthorization: true,
      docExpansion: 'none', // Menyembunyikan detail endpoint saat pertama kali dibuka
      defaultModelsExpandDepth: 0, // Menyembunyikan model default
      layout: 'BaseLayout', // Tema UI
      customCss: `
        .swagger-ui .topbar { background-color: #3C4F76; }
        .swagger-ui .information-container { background-color: #F5F5F5; }
      `, // Menambahkan kustom CSS
      customSiteTitle: 'Custom Swagger UI', // Menambahkan judul kustom
    },
  });
  app.enableCors({
    origin: '*',
    methods: 'GET, POST, PUT, DELETE',
    allowedHeaders: 'Content-Type, Authorization',
  });
  const logger = app.get<Logger>(WINSTON_MODULE_PROVIDER);
  app.useGlobalFilters(new ValidationFilter(logger));
  app.useGlobalFilters(new PrismaFilter(logger));
  app.useGlobalFilters(new ThrottlerFilter(logger));

  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 2788);
}
bootstrap();
