import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv';

import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)

dotenv.config();

const prisma = new PrismaClient({adapter})

async function main() {

  const password = await bcrypt.hash("minerop@7890", 10)

  await prisma.user.create({
    data: {
      email: "yashjee2003@gmail.com",
      password: password,
      name: "Yash",
      role: "OWNER",
      active: true,
      emailVerified: true
    }
  })

  console.log("Sample user created")

}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })