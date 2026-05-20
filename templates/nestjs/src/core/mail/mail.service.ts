import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'

import { LoggerService } from '@/common/logger/logger.service'

@Injectable()
export class MailService {
    constructor(
        private readonly mailerService: MailerService,
        private readonly logger: LoggerService
    ) {}

    async sendMail(payload: ISendMailOptions) {
        try {
            await this.mailerService.sendMail(payload)
            this.logger.log(`Email sent to ${payload.to} with subject "${payload.subject}"`)
        } catch (error: any) {
            this.logger.error(`Failed to send email to ${payload.to} with subject "${payload.subject}"`, error)
        }
    }
    async sendVerifyEmail(to: string, name: string, otp: string) {
        await this.sendMail({
            to,
            subject: 'Verify Your Email',
            template: 'verify-email',
            context: {
                name,
                otp
            }
        })
    }
}
