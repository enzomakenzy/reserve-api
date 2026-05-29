import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import { RolesGuard } from "@/infra/auth/roles.guard";
import { Controller, Get, HttpCode, NotFoundException, Param, UseGuards, UsePipes } from "@nestjs/common";
import { GetOwnProfileUseCase } from "../use-cases/get-own-profile.use-case";
import { Roles } from "@/infra/auth/roles.decorator";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { idParamSchema } from "@/infra/https/dtos/id-param.dto";
import { UserNotFoundError } from "../use-cases/errors/user-not-found.error";
import { UserPresenter } from "../presenters/user.presenter";

@Controller("/users/me/:id")
@UseGuards(JwtAuthGuard, RolesGuard)
export class GetOwnProfileController {
  constructor(private getOwnProfileUseCase: GetOwnProfileUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN", "COMMON")
  @UsePipes(new ZodValidationPipe(idParamSchema))
  async handle(@Param("id") id: string) {
    try {
      const result = await this.getOwnProfileUseCase.execute({ userId: id });

      const { user } = result;
      
      return UserPresenter.toHTTP(user);
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
