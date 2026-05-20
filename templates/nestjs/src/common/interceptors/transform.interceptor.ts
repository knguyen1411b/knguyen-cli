import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common'
import { FastifyReply } from 'fastify'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

export interface Response<T> {
    data: T
    meta?: Record<string, unknown>
    statusCode: number
    message: string
    timestamp: string
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
        const response = context.switchToHttp().getResponse<FastifyReply>()

        return next.handle().pipe(
            map((data: any) => {
                const statusCode = response.statusCode

                return {
                    success: true,
                    statusCode,
                    message: data?.message || 'Success',
                    data: data?.data ?? data,
                    meta: data?.meta,
                    timestamp: new Date().toISOString()
                }
            })
        )
    }
}
