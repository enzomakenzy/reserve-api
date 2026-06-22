export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export type UserRole = "ADMIN" | "COMMON";

export class User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;

  static create(data: {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    createdAt: Date;
  }) {
    const user = new User();

    user.id = data.id;
    user.name = data.name;
    user.email = data.email;
    user.password = data.password;
    user.role = data.role;
    user.createdAt = data.createdAt;

    return user;
  }
}

