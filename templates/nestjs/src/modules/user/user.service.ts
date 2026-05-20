import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { User } from '@prisma/client'
import * as bcrypt from 'bcrypt'

import { PrismaService } from '@/core/prisma/prisma.service'
import { CloudinaryService } from '@/core/storage/cloudinary.service'
import { PaginationDto, paginate } from '@/helper/pagination.util'

import { CreateUserDto, UpdateUserDto } from './dto/user.dto'

@Injectable()
export class UserService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly cloudinaryService: CloudinaryService
    ) {}

    async create(dto: CreateUserDto) {
        const { password, ...rest } = dto

        await this.prismaService.user.create({
            data: {
                ...rest,
                passwordHash: await bcrypt.hash(password, 10)
            }
        })
    }

    getMe(user: User): Partial<User> {
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            avatarUrl: user.avatarUrl,
            role: user.role,
            status: user.status,
            metadata: user.metadata
        }
    }

    async uploadAvatar(req: any) {
        const file = await req.file()

        if (!file) throw new BadRequestException('Empty file')

        const uploadResult: any = await this.cloudinaryService.uploadImage(req.user.id, file.file)

        await this.prismaService.user.update({
            where: { id: req.user.id },
            data: { avatarUrl: uploadResult.secure_url }
        })
    }

    async findAll(query: PaginationDto) {
        return paginate(this.prismaService.user, query)
    }

    async findOne(id: string) {
        const user = await this.prismaService.user.findFirst({
            where: {
                id,
                deletedAt: null
            },
            select: {
                id: true,
                username: true,
                email: true,
                fullName: true,
                avatarUrl: true,
                role: true,
                status: true,
                updatedAt: true,
                createdAt: true
            }
        })

        if (!user) {
            throw new NotFoundException('User not found')
        }

        return user
    }

    async update(id: string, dto: UpdateUserDto) {
        await this.findOne(id)

        const { password, ...rest } = dto

        const data = {
            ...rest,
            ...(password && {
                passwordHash: await bcrypt.hash(password, 10)
            })
        }

        await this.prismaService.user.update({ where: { id }, data })
    }

    async remove(id: string) {
        await this.findOne(id)

        await this.prismaService.user.update({
            where: { id },
            data: { deletedAt: new Date() }
        })
    }
}
