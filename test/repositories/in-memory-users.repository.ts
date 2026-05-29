import { UsersRepository } from "@/modules/users/repositories/users.repository";
import { CreateUserData, User } from "@/modules/users/entities/user";
import { randomUUID } from "node:crypto";

export class InMemoryUsersRepository implements UsersRepository {
  public items: User[] = [];

  async findById(id: string): Promise<User | null> {
    const user = this.items.find((item) => item.id === id);

    if (!user) {
      return null;
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = this.items.find((item) => item.email === email);

    if (!user) {
      return null;
    }

    return user;
  }

  async create(data: CreateUserData): Promise<User> {
    const user: User = {
      ...data,
      id: randomUUID(),
      role:  data.role ?? "COMMON",
      createdAt: new Date(),
    };

    this.items.push(user);

    return user;
  }
}
