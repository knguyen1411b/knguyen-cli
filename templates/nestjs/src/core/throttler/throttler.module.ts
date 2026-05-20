import { Module } from '@nestjs/common'
import { ThrottlerModule as AppThrottlerModule } from '@nestjs/throttler'

import { ConfigModule } from '../config/config.module'
import { ConfigService } from '../config/config.service'

@Module({
    imports: [
        AppThrottlerModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                throttlers: [
                    {
                        ttl: config.getSecurityConfig().rateLimit.ttl,
                        limit: config.getSecurityConfig().rateLimit.limit
                    }
                ]
            })
        })
    ]
})
export class ThrottlerModule {}
