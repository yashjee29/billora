import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { JwtModule } from './jwt/jwt.module';
import { MailModule } from './mail/mail.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { StoresModule } from './stores/stores.module';
import { UserModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({ 
      isGlobal: true
     }),
    AuthModule, 
    PrismaModule, 
    JwtModule, 
    MailModule, StoresModule, UserModule, ProductsModule,
    // ThrottlerModule.forRoot({
    //   throttlers: [
    //     {
    //       ttl: 60,
    //       limit: 5
    //     }
    //   ]
    // }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
