import { Injectable } from '@nestjs/common'
import { v2 as cloudinary } from 'cloudinary'

import { ConfigService } from '../config/config.service'

@Injectable()
export class CloudinaryService {
    constructor(private readonly configService: ConfigService) {
        const cloud = this.configService.getCloudinaryConfig()

        cloudinary.config({
            cloud_name: cloud.cloudName,
            api_key: cloud.apiKey,
            api_secret: cloud.apiSecret
        })
    }

    async uploadImage(userId: string, stream: any): Promise<any> {
        return new Promise((resolve, reject) => {
            const upload = cloudinary.uploader.upload_stream(
                {
                    folder: this.configService.getCloudinaryConfig().folder,
                    public_id: `${this.configService.getCloudinaryConfig().publicIdPrefix}${userId}`,
                    resource_type: 'image',
                    overwrite: true
                },
                (error, result) => {
                    if (error) return reject(error)
                    resolve(result)
                }
            )
            stream.pipe(upload)
        })
    }
}
