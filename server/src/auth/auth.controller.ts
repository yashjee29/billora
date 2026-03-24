import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { CurrentUser } from './current-user.decorator';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.guard';

@Controller('/api/v1/auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('login')
    login(@Body() body: { email: string, password: string }) {
        return this.authService.login(body.email, body.password);
    }

    @Post('verify-otp')
    verifyOtp(@Body() body: { email: string, otp: string }) {
        return this.authService.verifyOtp(body.email, body.otp);
    }

    @Get("me")
    @UseGuards(JwtAuthGuard)
    getprofile(@CurrentUser() user: any) {
        return user;
    }

    @Post("select-store")
    @UseGuards(JwtAuthGuard)
    selectStore(@CurrentUser() user: any, @Body() body: { storeId: string }) {
        return this.authService.selectStore(user, body.storeId);
    }
}
