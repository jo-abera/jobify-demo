/**
 * Shared Prisma client singleton.
 *
 * Imported by controllers, the scraper, and seed script. A single instance
 * avoids exhausting database connections under Express's concurrent requests.
 */

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

module.exports = prisma
