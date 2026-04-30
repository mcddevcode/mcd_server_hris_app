import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { PrismaService } from './prisma/prisma.service';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ValidationService } from './validation/validation.service';
import { JwtModule } from '@nestjs/jwt';
import { JWT_CONST } from './config/constant';
import { AuthGuard } from './guard/auth.guard';
import { MulterModule } from '@nestjs/platform-express';
import { join } from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';
import { colorizeText } from './colorize.text';
import { ConfigModule } from '@nestjs/config';
import { HashingService } from './hashing/hashing.service';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: join('./uploads'), // Direktori tempat gambar disimpan
      serveRoot: '/uploads', // URL path untuk mengakses gambar
    }),
    MulterModule.register({
      dest: './uploads',
    }),
    JwtModule.register({
      global: true,
      secret: JWT_CONST.secret,
      // signOptions: { expiresIn: '60m' },
    }),
    ThrottlerModule.forRoot([{ ttl: 1000, limit: 3 }]),
    WinstonModule.forRoot({
      format: winston.format.json(),
      transports: [
        new winston.transports.File({
          filename: 'logs/info-app.log',
          level: 'info',
          maxsize: 1 * 1024 * 1024,
          maxFiles: 10,
          format: winston.format.combine(
            winston.format.simple(),
            winston.format.timestamp({ format: 'dd/MMM/YYYY HH:mm:ss' }),
            winston.format.printf(({ level, message, timestamp }) => {
              return `${timestamp} [${level.toUpperCase()}]: ${message.toString().replace('[1mPOST[0m [32m', '').replace('[0m', '')}`;
            }),
          ),
        }),
        new winston.transports.File({
          filename: 'logs/error-app.log',
          level: 'error',
          maxsize: 1 * 1024 * 1024,
          maxFiles: 5,
          format: winston.format.combine(
            winston.format.simple(),
            winston.format.timestamp({ format: 'dd/MMM/YYYY HH:mm:ss' }),
            winston.format.printf(({ level, message, timestamp }) => {
              return `${timestamp} [${level.toUpperCase()}]: ${message.toString().replace('[1mPOST[0m [32m', '').replace('[0m', '')}`;
            }),
          ),
        }),
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.simple(),
            winston.format.timestamp({ format: 'dd/MMM/YYYY HH:mm:ss' }),
            winston.format.printf(({ level, message, timestamp }) => {
              let color = 'reset';
              if (level.toUpperCase() === 'INFO') {
                color = 'blue';
              } else if (level.toUpperCase() === 'WARN') {
                color = 'yellow';
              } else if (level.toUpperCase() === 'ERROR') {
                color = 'red';
              }
              const levelItem = colorizeText(level.toUpperCase(), color);
              const timestampItem = colorizeText(timestamp.toString().toUpperCase(), 'lightGray');
              return `${timestampItem} [${levelItem}]: ${message}`;
            }),
          ),
        }),
      ],
    }),
  ],
  providers: [
    PrismaService,
    HashingService,
    ValidationService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    // {
    //   provide: APP_GUARD,
    //   useClass: AuthGuard,
    // },
  ],
  exports: [WinstonModule, HashingService, PrismaService, ValidationService, MulterModule, ServeStaticModule],
})
export class CommonModule {}
