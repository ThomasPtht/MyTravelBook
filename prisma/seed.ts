import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// Compte utilisé par les tests Playwright (tests/comptes/login.spec.ts)
const TEST_USER = {
  username: "testuser",
  email: "test@gmail.com",
  password: "Test123!",
};

async function main() {
  const hashed = await bcrypt.hash(TEST_USER.password, 10);

  // upsert le compte de test pour les tests Playwright
  await prisma.user.upsert({
    where: { email: TEST_USER.email },
    update: {
      username: TEST_USER.username,
      password: hashed,
    },
    create: {
      username: TEST_USER.username,
      email: TEST_USER.email,
      password: hashed,
    },
  });

  console.log(`Seed OK: ${TEST_USER.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
