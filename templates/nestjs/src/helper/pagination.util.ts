import { ApiPropertyOptional } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Min } from 'class-validator'

export class PaginationDto {
    @ApiPropertyOptional({ example: 1, description: 'Page number' })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page?: number = 1

    @ApiPropertyOptional({ example: 10, description: 'Number of items per page' })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit?: number = 10

    @ApiPropertyOptional({ example: 'search term', description: 'Search query' })
    @IsOptional()
    @IsString()
    q?: string

    @ApiPropertyOptional({ example: 'createdAt', description: 'Field to sort by' })
    @IsOptional()
    @IsString()
    sort?: string = 'createdAt'

    @ApiPropertyOptional({ example: 'desc', description: 'Sort order (asc or desc)' })
    @IsOptional()
    @IsString()
    order?: 'asc' | 'desc' = 'desc'
}

export async function paginate(model: any, query: PaginationDto, options?: any) {
    const { page = 1, limit = 10, q, sort = 'createdAt', order = 'desc' } = query

    const skip = (page - 1) * limit

    const where = {
        ...(options?.where || {}),
        ...(q && options?.searchFields
            ? { OR: options.searchFields.map((field: string) => ({ [field]: { contains: q, mode: 'insensitive' } })) }
            : {})
    }

    const [data, total] = await Promise.all([
        model.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                [sort]: order
            },
            ...(options?.select && { select: options.select })
        }),
        model.count({ where })
    ])

    return {
        data,
        meta: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
        }
    }
}
