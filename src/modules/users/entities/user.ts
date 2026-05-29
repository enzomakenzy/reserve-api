import { User as PrismaUser } from "@/generated/prisma/client"
import { UserUncheckedCreateInput } from "@/generated/prisma/models";

export type User = PrismaUser;
export type CreateUserData = UserUncheckedCreateInput;
export type UserRole = User["role"];
