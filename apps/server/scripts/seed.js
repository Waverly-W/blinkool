import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const name = 'admin'
  const password = 'admin123'
  const hash = await bcrypt.hash(password, 10)
  await prisma.user.upsert({
    where: { name },
    update: { password: hash },
    create: { name, password: hash, role: 'admin' },
  })
  console.log('Seeded user admin/admin123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

