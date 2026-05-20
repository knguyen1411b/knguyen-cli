import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient, Role } from '@prisma/client'
import * as bcrypt from 'bcrypt'
import 'dotenv/config'

const prisma = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL
    })
})

const ADMIN = {
    username: 'admin',
    password: 'admin',
    email: 'admin@gmail.com',
    fullName: 'Admin User',
    role: Role.ADMIN
}

async function main() {
    await prisma.user.upsert({
        where: {
            username: ADMIN.username,
            email: ADMIN.email
        },
        update: {},
        create: {
            username: ADMIN.username,
            passwordHash: await bcrypt.hash(ADMIN.password, 10),
            email: ADMIN.email,
            fullName: ADMIN.fullName,
            role: ADMIN.role
        }
    })
    console.log('Admin user created or already exists.')
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
