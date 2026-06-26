import { Body, ConflictException, Controller, HttpCode, Post, UsePipes } from "@nestjs/common";
import { RegisterAdminUserUseCase } from "../use-cases/register-admin-user.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CreateUserDTO, createUserSchema } from "../dtos/register-user.dto";
import { UserEmailAlreadyExistsError } from "../use-cases/errors/user-email-already-exists.error";
import { Roles } from "@/infra/auth/roles.decorator";
import { ApiTags } from "@nestjs/swagger";
import { RegisterAdminUserDoc } from "../docs/register-admin-user.doc";

@Controller("/users/admin")
@ApiTags("users")
export class RegisterAdminUserController {
  constructor(private registerAdminUserUseCase: RegisterAdminUserUseCase) {}

  @Post()
  @HttpCode(201)
  @Roles("ADMIN")
  @RegisterAdminUserDoc()
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async handle(@Body() body: CreateUserDTO) {
    const { name, email, password } = body;

    try {
      await this.registerAdminUserUseCase.execute({
        name,
        email,
        password
      });

      return;
    } catch (error) {
      if (error instanceof UserEmailAlreadyExistsError) {
        throw new ConflictException(error.message);
      }

      throw error;
    }
  }
}
