import { Module } from '@nestjs/common'

import { ConfigModule } from './config/config.module'
import { MailModule } from './mail/mail.module'
import { PrismaModule } from './prisma/prisma.module'
import { AuthCoreModule } from './security/auth-core.module'
import { CloudinaryModule } from './storage/cloudinary.module'
import { ThrottlerModule } from './throttler/throttler.module'

@Module({
    imports: [ConfigModule, PrismaModule, AuthCoreModule, MailModule, ThrottlerModule, CloudinaryModule]
})
export class CoreModule {}
