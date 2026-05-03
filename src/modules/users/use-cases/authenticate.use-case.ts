import { Encrypter } from "@/infra/cryptography/encrypter";
import { HashComparer } from "@/infra/cryptography/hash-comparer";
import { User } from "@/modules/users/entities/user";
import { UsersRepository } from "@/modules/users/repositories/users.repository";
import { Injectable } from "@nestjs/common";
import { WrongCredentialsError } from "./errors/wrong-credentials.error";

interface AuthenticateUseCaseRequest {
  email: string;
  password: string;
}

interface AuthenticateUseCaseResponse {
  accessToken: string;
  user: User;
}

@Injectable()
export class AuthenticateUseCase {
  constructor(
    private usersRepository: UsersRepository,
    private hashComparer: HashComparer,
    private encrypter: Encrypter
  ) {}

  async execute({ email, password }: AuthenticateUseCaseRequest): Promise<AuthenticateUseCaseResponse> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new WrongCredentialsError();
    }

    const isPasswordValid = await this.hashComparer.compare(password, user.password);

    if (!isPasswordValid) {
      throw new WrongCredentialsError();
    }

    const accessToken = await this.encrypter.encrypt(
      {
        sub: user.id,
        role: user.role
      },
      {
        expiresIn: "7d"
      }
    );
    
    return {
      accessToken,
      user
    };
  }
}
