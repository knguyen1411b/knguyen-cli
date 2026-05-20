import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { Role, User, UserStatus } from '@prisma/client'

import { ConfigService } from '@/core/config/config.service'
import { PrismaService } from '@/core/prisma/prisma.service'
import { JwtTokenService } from '@/core/security/jwt-token.service'
import { PasswordService } from '@/core/security/password.service'
import { TokenService } from '@/core/security/token.service'

import { ChangePasswordDto, RegisterDto } from './dto/auth.dto'

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly configService: ConfigService,
        private readonly tokenService: TokenService,
        private readonly passwordService: PasswordService,
        private readonly jwtTokenService: JwtTokenService
    ) {}

    async register(dto: RegisterDto): Promise<void> {
        const exist = await this.prismaService.user.findFirst({
            where: {
                OR: [{ username: dto.username }, { email: dto.email }]
            }
        })

        if (exist) throw new ConflictException('Username or email already exists!')

        const hash = await this.passwordService.hash(dto.password)

        const user = await this.prismaService.user.create({
            data: {
                username: dto.username,
                passwordHash: hash,
                email: dto.email,
                fullName: dto.fullName,
                status: UserStatus.DISABLED,
                role: Role.USER
            }
        })
    }

    async validateLocalUser(username: string, password: string): Promise<User> {
        const user = await this.prismaService.user.findUnique({ where: { username } })
        if (!user) throw new UnauthorizedException('Invalid Credentials!')

        const isPasswordMatched = await this.passwordService.compare(password, user.passwordHash)
        if (!isPasswordMatched) throw new UnauthorizedException('Invalid Credentials!')

        return user
    }

    async login(userId: string): Promise<{ accessToken: string; refreshToken: string }> {
        const accessToken = await this.jwtTokenService.generateAccessToken(userId)
        const { tokenId, refreshToken } = this.tokenService.generateRefreshToken()

        const hashedRT = await this.passwordService.hash(refreshToken)

        await this.prismaService.refreshToken.deleteMany({
            where: {
                userId,
                expiresAt: {
                    lt: new Date()
                }
            }
        })

        const tokens = await this.prismaService.refreshToken.findMany({
            where: { userId },
            orderBy: { createdAt: 'asc' },
            take: 5
        })

        if (tokens.length >= 5) {
            await this.prismaService.refreshToken.delete({
                where: { tokenId: tokens[0].tokenId }
            })
        }

        await this.prismaService.refreshToken.create({
            data: {
                tokenId,
                tokenHash: hashedRT,
                userId,
                expiresAt: new Date(Date.now() + this.configService.getAuthConfig().jwt.refreshExpiresIn)
            }
        })

        return { accessToken, refreshToken }
    }

    async logout(refreshToken: string): Promise<void> {
        const tokenId = this.tokenService.extractTokenId(refreshToken)

        const token = await this.prismaService.refreshToken.findUnique({
            where: { tokenId }
        })

        if (!token) return

        if (token.expiresAt < new Date()) {
            await this.prismaService.refreshToken.delete({
                where: { tokenId }
            })
            return
        }

        const matched = await this.passwordService.compare(refreshToken, token.tokenHash)

        if (!matched) return

        await this.prismaService.refreshToken.delete({
            where: { tokenId }
        })
    }

    async logoutAll(userId: string): Promise<void> {
        await this.prismaService.refreshToken.deleteMany({
            where: { userId }
        })
    }

    async validateJwtUser(userId: string): Promise<User> {
        const user = await this.prismaService.user.findUnique({
            where: { id: userId }
        })
        if (!user) throw new UnauthorizedException('User not found!')
        return user
    }

    async changePassword(userId: string, dto: ChangePasswordDto): Promise<void> {
        const user = await this.prismaService.user.findUnique({
            where: { id: userId }
        })
        if (!user) throw new UnauthorizedException('User not found!')

        const isCurrentPasswordMatched = await this.passwordService.compare(dto.currentPassword, user.passwordHash)
        if (!isCurrentPasswordMatched) throw new UnauthorizedException('Current password is incorrect!')
        const newPasswordHash = await this.passwordService.hash(dto.newPassword)

        await this.prismaService.user.update({
            where: { id: userId },
            data: { passwordHash: newPasswordHash }
        })
    }

    async refresh(oldRefreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
        const oldTokenId = this.tokenService.extractTokenId(oldRefreshToken)
        const oldToken = await this.prismaService.refreshToken.findUnique({
            where: { tokenId: oldTokenId }
        })

        if (!oldToken) throw new UnauthorizedException('Invalid refresh token!')

        if (oldToken.expiresAt < new Date()) {
            await this.prismaService.refreshToken.delete({
                where: { tokenId: oldTokenId }
            })
            throw new UnauthorizedException('Refresh token expired!')
        }

        const isMatched = await this.passwordService.compare(oldRefreshToken, oldToken.tokenHash)

        if (!isMatched) throw new UnauthorizedException('Invalid refresh token!')

        const user = await this.prismaService.user.findUnique({
            where: { id: oldToken.userId }
        })
        if (!user) throw new UnauthorizedException('Invalid refresh token!')

        const accessToken = await this.jwtTokenService.generateAccessToken(user.id)

        const { tokenId, refreshToken } = this.tokenService.generateRefreshToken()

        const hashedRT = await this.passwordService.hash(refreshToken)
        await this.prismaService.refreshToken.create({
            data: {
                tokenId,
                tokenHash: hashedRT,
                userId: user.id,
                expiresAt: new Date(Date.now() + this.configService.getAuthConfig().jwt.refreshExpiresIn)
            }
        })
        await this.prismaService.refreshToken.delete({
            where: { tokenId: oldTokenId }
        })
        return { accessToken, refreshToken }
    }
}
