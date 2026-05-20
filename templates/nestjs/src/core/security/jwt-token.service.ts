import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

import { ConfigService } from '../config/config.service'

@Injectable()
export class JwtTokenService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) {}

    async generateAccessToken(userId: string) {
        const jwtConfig = this.configService.getAuthConfig().jwt

        return this.jwtService.signAsync(
            { sub: userId },
            {
                secret: jwtConfig.secret,
                expiresIn: jwtConfig.expiresIn
            }
        )
    }
}
