import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import * as dotenv from "dotenv";
import { hash } from "bcryptjs";

dotenv.config();

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function seed() {
  const passwordHash = await hash("ReserveAPI123!", 8);

  await prisma.user.upsert({
    where: { email: "johndoe@email.com" },
    update: {},
    create: {
      name: "John Doe",
      email: "johndoe@email.com",
      role: "ADMIN",
      password: passwordHash
    }
  });
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
