import { Injectable } from "@nestjs/common";
import { User } from "../entities/user";
import { UsersRepository } from "../repositories/users.repository";
import { UserEmailAlreadyExistsError } from "./errors/user-email-already-exists.error";
import { HashGenerator } from "@/infra/cryptography/hash-generator";

interface RegisterAdminUserUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

interface RegisterAdminUserUseCaseResponse {
  user: User;
}

@Injectable()
export class RegisterAdminUserUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private hashGenerator: HashGenerator
  ) {}

  async execute({ name, email, password }: RegisterAdminUserUseCaseRequest): Promise<RegisterAdminUserUseCaseResponse> {
    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new UserEmailAlreadyExistsError();
    }

    const hashedPassword = await this.hashGenerator.hash(password);

    const user = await this.usersRepository.create({
      name,
      email,
      password: hashedPassword,
      role: "ADMIN"
    });

    return { user };
  }
}
