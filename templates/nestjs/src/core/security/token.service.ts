import { Injectable } from '@nestjs/common'
import { randomBytes, randomUUID } from 'crypto'

@Injectable()
export class TokenService {
    generateRefreshToken(): { tokenId: string; refreshToken: string } {
        const tokenId = randomUUID()
        const refreshToken = tokenId + '.' + randomBytes(64).toString('hex')
        return { tokenId, refreshToken }
    }

    extractTokenId(refreshToken: string): string {
        return refreshToken.split('.')[0]
    }
}
