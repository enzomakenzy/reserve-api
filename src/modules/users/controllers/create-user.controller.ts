import { Controller } from "@nestjs/common";
import { CreateUserUseCase } from "../use-cases/create-user.use-case";

@Controller("/users")
export class CreateUserController {
  constructor(private createUserUseCase: CreateUserUseCase) {}

  async handle() {
    
  }
}
