import { Body, Controller, HttpCode, Post, Req, Request, UseGuards } from '@nestjs/common'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'

import { Public } from '@/common/decorators/public.decorator'

import { AuthService } from './auth.service'
import { ChangePasswordDto, RegisterDto } from './dto/auth.dto'
import { LocalAuthGuard } from './guards/local-auth.guard'

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Create a new user account' })
    @ApiResponse({ status: 201, description: 'User registered successfully' })
    @ApiResponse({ status: 409, description: 'Username already exists' })
    @ApiResponse({ status: 400, description: 'Bad Request' })
    @ApiBody({ type: RegisterDto })
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto)
    }

    @Public()
    @UseGuards(LocalAuthGuard)
    @HttpCode(200)
    @Post('login')
    @ApiOperation({ summary: 'Login and obtain access token' })
    @ApiResponse({ status: 200, description: 'Login successful, access token issued' })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    @ApiBody({ schema: { properties: { username: { type: 'string' }, password: { type: 'string' } } } })
    login(@Request() req: any) {
        return this.authService.login(req.user.id)
    }

    @Post('change-password')
    @HttpCode(200)
    @ApiOperation({ summary: 'Change user password' })
    @ApiResponse({ status: 200, description: 'Password changed successfully' })
    @ApiResponse({ status: 400, description: 'Bad Request' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @ApiBody({ type: ChangePasswordDto })
    changePassword(@Request() req: any, @Body() dto: ChangePasswordDto) {
        return this.authService.changePassword(req.user.id, dto)
    }

    @Public()
    @Post('refresh')
    @HttpCode(200)
    @ApiOperation({ summary: 'Refresh access token' })
    @ApiResponse({ status: 200, description: 'Access token refreshed successfully' })
    @ApiResponse({ status: 401, description: 'Invalid refresh token' })
    @ApiBody({ schema: { properties: { refreshToken: { type: 'string' } } } })
    refresh(@Body('refreshToken') refreshToken: string) {
        return this.authService.refresh(refreshToken)
    }

    @Post('logout')
    @HttpCode(200)
    @ApiOperation({ summary: 'Logout from current device' })
    @ApiResponse({ status: 200, description: 'Logged out successfully' })
    @ApiResponse({ status: 401, description: 'Invalid refresh token' })
    @ApiBody({ schema: { properties: { refreshToken: { type: 'string' } } } })
    logout(@Body('refreshToken') refreshToken: string) {
        return this.authService.logout(refreshToken)
    }

    @Post('logout-all')
    @HttpCode(200)
    @ApiOperation({ summary: 'Logout from all devices' })
    @ApiResponse({ status: 200, description: 'All sessions revoked' })
    logoutAll(@Req() req: any) {
        return this.authService.logoutAll(req.user.id)
    }
}
