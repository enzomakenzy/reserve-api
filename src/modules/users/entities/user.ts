import { User as PrismaUser } from "@/generated/prisma/client"

export type User = PrismaUser;
export type CreateUserData = Omit<User,  "id" | "createdAt" | "updatedAt">;
export type UserRole = User["role"];
