const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
const email = process.argv[2]
prisma.user
  .findUnique({ where: { email }, select: { id: true, name: true, email: true, role: true, isBanned: true } })
  .then((u) => console.log(u ? JSON.stringify(u, null, 2) : 'NOT_FOUND'))
  .finally(() => prisma.$disconnect())
