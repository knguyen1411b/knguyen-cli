import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, HttpStatus, Inject } from '@nestjs/common'
import type { FastifyReply } from 'fastify'

import { LoggerService } from '../logger/logger.service'

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    constructor(@Inject(LoggerService) private readonly loggerService: LoggerService) {}

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp()
        const reply = ctx.getResponse<FastifyReply>()
        const request = ctx.getRequest()

        const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR

        let message: any = 'Internal server error'
        let errors: any = undefined

        if (exception instanceof HttpException) {
            const res = exception.getResponse()

            if (typeof res === 'object') {
                message = (res as any).message || message
                errors = (res as any).errors
            } else {
                message = res
            }
        }

        reply.status(status).send({
            success: false,
            statusCode: status,
            message,
            errors,
            timestamp: new Date().toISOString(),
            path: request.url
        })
    }
}
