import { Injectable } from "@nestjs/common";
import { User, UserRole } from "../entities/user";
import { UsersRepository } from "../repositories/users.repository";
import { UserEmailAlreadyExistsError } from "./errors/user-email-already-exists.error";
import { HashGenerator } from "@/infra/cryptography/hash-generator";

interface CreateUserUseCaseRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

interface CreateUserUseCaseResponse {
  user: User;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private hashGenerator: HashGenerator
  ) {}

  async execute({ name, email, password, role }: CreateUserUseCaseRequest): Promise<CreateUserUseCaseResponse> {
    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new UserEmailAlreadyExistsError();
    }

    const hashedPassword = await this.hashGenerator.hash(password);

    const user = await this.usersRepository.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    return { user };
  }
}
