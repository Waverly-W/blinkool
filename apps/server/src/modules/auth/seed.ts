import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

async function main() {
  const prisma = new PrismaClient()
  const name = 'admin'
  const password = 'admin123'
  const hash = await bcrypt.hash(password, 10)
  await prisma.user.upsert({
    where: { name },
    update: { password: hash },
    create: { name, password: hash, role: 'admin' },
  })
  await prisma.$disconnect()
  console.log('Seeded user admin/admin123')
}
main().catch((e) => { console.error(e); process.exit(1) })

