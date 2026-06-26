import { Controller, Get, HttpCode, NotFoundException } from "@nestjs/common";
import { GetOwnProfileUseCase } from "../use-cases/get-own-profile.use-case";
import { Roles } from "@/infra/auth/roles.decorator";
import { UserNotFoundError } from "../use-cases/errors/user-not-found.error";
import { UserPresenter } from "../presenters/user.presenter";
import { ApiTags } from "@nestjs/swagger";
import { GetOwnProfileDoc } from "../docs/get-own-profile.doc";
import { CurrentUser } from "@/infra/auth/current-user.decorator";
import { type UserPayload } from "@/infra/auth/jwt-strategy.service";

@Controller("/users/me/:id")
@ApiTags("users")
export class GetOwnProfileController {
  constructor(private getOwnProfileUseCase: GetOwnProfileUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN", "COMMON")
  @GetOwnProfileDoc()
  async handle(@CurrentUser() userToken: UserPayload) {
    try {
      const { sub: userId } = userToken;
      
      const result = await this.getOwnProfileUseCase.execute({ userId });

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
