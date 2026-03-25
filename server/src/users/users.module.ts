import { Module } from '@nestjs/common';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { MailService } from 'src/mail/mail.service';
import { RolesGuard } from 'src/auth/roles.guard';

@Module({
  providers: [UserService, PrismaService, MailService, RolesGuard],
  controllers: [UserController],
})
export class UserModule {}
