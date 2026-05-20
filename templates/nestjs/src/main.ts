import compress from '@fastify/compress'
import fastifyCors from '@fastify/cors'
import helmet from '@fastify/helmet'
import multipart from '@fastify/multipart'
import { Logger, VersioningType } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import * as yaml from 'js-yaml'

import { AppModule } from './app.module'
import { LoggerService } from './common/logger/logger.service'
import { ConfigService } from './core/config/config.service'

async function bootstrap() {
    const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), { bufferLogs: true })
    const logger = app.get(LoggerService)

    app.useLogger(logger)

    const configService = app.get(ConfigService)
    const appConfig = configService.getAppConfig()

    const { apiPrefix, host, port } = appConfig

    const swaggerConfig = configService.getSwaggerConfig()

    app.setGlobalPrefix(apiPrefix, {
        exclude: [swaggerConfig.path, 'openapi.json', 'openapi.yaml']
    })

    const fastifyInstance = app.getHttpAdapter().getInstance()

    await fastifyInstance.register(helmet as any)
    await fastifyInstance.register(compress as any)
    await fastifyInstance.register(fastifyCors as any, configService.getCorsConfig())
    await fastifyInstance.register(multipart as any, { limits: { fileSize: 5 * 1024 * 1024 } })

    app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' })

    if (swaggerConfig?.enabled) {
        const apiDocVersion = swaggerConfig?.version || '1.0.0'

        const options = new DocumentBuilder()
            .setOpenAPIVersion(swaggerConfig?.openApiVersion || '3.1.0')
            .setTitle(swaggerConfig?.title || 'API Documentation')
            .setDescription(swaggerConfig?.description || 'API Documentation Description')
            .addBearerAuth()
            .setVersion(apiDocVersion)
            .build()

        const document = SwaggerModule.createDocument(app, options)
        SwaggerModule.setup(swaggerConfig?.path || 'docs', app, document)

        fastifyInstance.get('/openapi.yaml', (_, reply) => {
            reply.header('Content-Type', 'text/yaml')
            reply.send(yaml.dump(document))
        })
    }

    await app.listen(port ?? 3000, host ?? '0.0.0.0')
    const appUrl = await app.getUrl()
    logger.log(`Application is running on: ${appUrl}`)

    if (swaggerConfig?.enabled) {
        const swaggerPath = swaggerConfig?.path || 'docs'
        logger.log(`Swagger API documentation available at: ${appUrl}/${swaggerPath}`)
    }
}

bootstrap().catch(err => {
    new Logger('Bootstrap').error(`Failed to start application: ${err.message}`, err.stack)
    process.exit(1)
})
