export default () => ({
    app: {
        name: process.env.APP_NAME || 'Nest JS Project',
        version: process.env.API_VERSION || '1.0',
        port: parseInt(process.env.PORT || '7009', 10),
        host: process.env.HOST || 'localhost',
        apiPrefix: process.env.API_PREFIX || 'api'
    },
    database: {
        url: process.env.DATABASE_URL
    },
    auth: {
        jwt: {
            secret: process.env.JWT_SECRET,
            expiresIn: Number(process.env.JWT_EXPIRES_IN) || 900,
            refreshExpiresIn: Number(process.env.JWT_REFRESH_EXPIRES_IN) || 7 * 24 * 3600 * 1000
        },
        betterAuth: {
            allowed_origins: (process.env.ALLOWED_ORIGINS ?? '').split(', ')
        }
    },
    cors: {
        enabled: true,
        origin: '*',
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
    },
    swagger: {
        enabled: false,
        title: 'NestJS Project API',
        description: 'NestJS Project API documentation',
        version: process.env.API_DOC_VERSION || '1.0.0',
        path: 'docs',
        openApiVersion: process.env.OPEN_API_VERSION || '3.1.0'
    },
    cloudinary: {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET,
        folder: process.env.CLOUDINARY_FOLDER,
        publicIdPrefix: process.env.CLOUDINARY_PUBLIC_ID_PREFIX
    },
    mail: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    },
    security: {
        helmet: true,
        rateLimit: true
    }
})
