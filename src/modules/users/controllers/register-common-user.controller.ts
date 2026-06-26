import { BadRequestException, Body, Controller, HttpCode, Post, UsePipes } from "@nestjs/common";
import { RegisterCommonUserUseCase } from "../use-cases/register-common-user.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CreateUserDTO, createUserSchema } from "../dtos/register-user.dto";
import { UserEmailAlreadyExistsError } from "../use-cases/errors/user-email-already-exists.error";
import { Public } from "@/infra/auth/public.decorator";

@Controller("/users/common")
@Public()
export class RegisterCommonUserController {
  constructor(private registerCommonUserUseCase: RegisterCommonUserUseCase) {}

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async handle(@Body() body: CreateUserDTO) {
    const { name, email, password } = body;

    try {
      await this.registerCommonUserUseCase.execute({
        name,
        email,
        password
      });
  
      return;
    } catch (error) {
      if (error instanceof UserEmailAlreadyExistsError) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
