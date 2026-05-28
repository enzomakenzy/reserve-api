import { BadRequestException, Body, Controller, HttpCode, Post, UseGuards, UsePipes } from "@nestjs/common";
import { RegisterAdminUserUseCase } from "../use-cases/register-admin-user.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CreateUserDTO, createUserSchema } from "../dtos/register-user.dto";
import { UserEmailAlreadyExistsError } from "../use-cases/errors/user-email-already-exists.error";
import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import { RolesGuard } from "@/infra/auth/roles.guard";
import { Roles } from "@/infra/auth/roles.decorator";

@Controller("/users/admin")
@UseGuards(JwtAuthGuard, RolesGuard)
export class RegisterAdminUserController {
  constructor(private registerAdminUserUseCase: RegisterAdminUserUseCase) {}

  @Post()
  @HttpCode(201)
  @Roles("ADMIN")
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
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
