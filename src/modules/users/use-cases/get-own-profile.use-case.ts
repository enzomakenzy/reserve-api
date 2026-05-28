import { Injectable } from "@nestjs/common";
import { User } from "../entities/user";
import { UsersRepository } from "../repositories/users.repository";
import { UserNotFoundError } from "./errors/user-not-found.error";

interface GetOwnProfileUseCaseRequest {
  userId: string;
}

interface GetOwnProfileUseCaseResponse {
  user: User;
}

@Injectable()
export class GetOwnProfileUseCase {
  constructor(private usersRepository: UsersRepository) {}

  async execute({ userId }: GetOwnProfileUseCaseRequest): Promise<GetOwnProfileUseCaseResponse> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new UserNotFoundError();
    }

    return { user };
  }
}
