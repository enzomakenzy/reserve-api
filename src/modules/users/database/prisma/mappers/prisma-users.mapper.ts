import { Prisma, User as PrismaUser } from "@/generated/prisma/client";
import { User } from "@/modules/users/entities/user";

export class PrismaUsersMapper {
  static toDomain(raw: PrismaUser): User {
    return User.create({
      id: raw.id,
      name: raw.name,
      email: raw.email,
      password: raw.password,
      role: raw.role,
      createdAt: raw.createdAt
    });
  }

  static toPrisma(data: User): Prisma.UserUncheckedCreateInput {
    return {
      id: data.id,
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      createdAt: data.createdAt
    };
  }
}
