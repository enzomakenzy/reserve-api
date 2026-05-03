import { Body, Controller, HttpCode, Post, UsePipes } from "@nestjs/common";
import { RegisterCommonUserUseCase } from "../use-cases/register-common-user.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CreateUserDTO, createUserSchema } from "../dtos/register-user.dto";

@Controller("/users/common")
export class RegisterCommonUserController {
  constructor(private registerCommonUserUseCase: RegisterCommonUserUseCase) {}

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async handle(@Body() body: CreateUserDTO) {
    const { name, email, password } = body;

    await this.registerCommonUserUseCase.execute({
      name,
      email,
      password
    });

    return;
  }
}
