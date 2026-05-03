import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { User } from "@/modules/users/entities/user";
import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeUser(override: Partial<User> = {}): User {
  const user: User = {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    role: "COMMON",
    createdAt: new Date(),
    ...override
  };
  
  return user;
}

@Injectable()
export class UserFactory {
  constructor(private prisma: PrismaService) {}

  async makePrismaUser(data: Partial<User> = {}) {
    const user = makeUser(data);

    await this.prisma.user.create({
      data: user
    });

    return user;
  }
}

