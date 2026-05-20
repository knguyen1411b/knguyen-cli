import { Global, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'

import { JwtTokenService } from './jwt-token.service'
import { PasswordService } from './password.service'
import { JwtStrategy } from './strategies/jwt.strategy'
import { TokenService } from './token.service'

@Global()
@Module({
    imports: [JwtModule],
    providers: [JwtStrategy, JwtTokenService, PasswordService, TokenService],
    exports: [JwtTokenService, PasswordService, TokenService]
})
export class AuthCoreModule {}
