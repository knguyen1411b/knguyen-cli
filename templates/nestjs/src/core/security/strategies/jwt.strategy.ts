import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'

import { ConfigService } from '@/core/config/config.service'
import { PrismaService } from '@/core/prisma/prisma.service'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        configService: ConfigService,
        private readonly prismaService: PrismaService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: configService.getAuthConfig().jwt.secret,
            ignoreExpiration: false
        })
    }

    async validate(payload: { sub: string }) {
        const user = await this.prismaService.user.findUnique({ where: { id: payload.sub } })
        if (!user) throw new UnauthorizedException('Invalid token!')
        return user
    }
}
