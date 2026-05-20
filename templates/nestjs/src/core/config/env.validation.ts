import Joi from 'joi'

export const envValidationSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
    APP_NAME: Joi.string().default('NestJS Application'),
    APP_VERSION: Joi.string().default('1.0.0'),
    PORT: Joi.number().default(3000),
    HOST: Joi.string().default('localhost'),
    API_PREFIX: Joi.string().default('api'),
    DATABASE_URL: Joi.string().required(),
    JWT_SECRET: Joi.string().required(),
    JWT_EXPIRES_IN: Joi.number().default(900),
    JWT_REFRESH_EXPIRES_IN: Joi.number().default(604800),
    ALLOWED_ORIGINS: Joi.string().required(),
    API_DOCS_VERSION: Joi.string().default('1.0.0'),
    OPEN_API_VERSION: Joi.string().default('3.1.0'),
    CLOUDINARY_CLOUD_NAME: Joi.string().required(),
    CLOUDINARY_API_KEY: Joi.string().required(),
    CLOUDINARY_API_SECRET: Joi.string().required(),
    CLOUDINARY_FOLDER: Joi.string().default('my-app'),
    CLOUDINARY_PUBLIC_ID_PREFIX: Joi.string().default('user_'),
    MAIL_USER: Joi.string().required(),
    MAIL_PASS: Joi.string().required()
})
