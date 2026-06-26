import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { Controller, Get, HttpCode, NotFoundException, Query } from "@nestjs/common";
import { type FetchUserReservationsQueryDTO, fetchUserReservationsQuerySchema } from "../dtos/fetch-user-reservations.dto";
import { FetchUserReservationsUseCase } from "../use-cases/fetch-user-reservations.use-case";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { CurrentUser } from "@/infra/auth/current-user.decorator";
import { type UserPayload } from "@/infra/auth/jwt-strategy.service";
import { ApiTags } from "@nestjs/swagger";
import { FetchUserReservationsDoc } from "../docs/fetch-user-reservations.doc";
import { Roles } from "@/infra/auth/roles.decorator";

@Controller("/reservations/me")
@ApiTags("reservations")
export class FetchUserReservationsController {
  constructor(private fetchUserReservations: FetchUserReservationsUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN", "COMMON")
  @FetchUserReservationsDoc()
  async handle(
    @Query(new ZodValidationPipe(fetchUserReservationsQuerySchema)) values: FetchUserReservationsQueryDTO,
    @CurrentUser() user: UserPayload
  ) {
    try {
      const { page, status } = values;
      const { sub: userId } = user;
      
      const { meta, reservations } = await this.fetchUserReservations.execute({
        userId,
        page,
        status
      });
      
      return { meta, reservations };
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
