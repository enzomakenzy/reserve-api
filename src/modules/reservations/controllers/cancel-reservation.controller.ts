import { BadRequestException, Controller, HttpCode, NotFoundException, Param, Patch, UnauthorizedException, UsePipes } from "@nestjs/common";
import { CancelReservationUseCase } from "../use-cases/cancel-reservation.use-case";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ReservationNotFoundError } from "../use-cases/errors/reservation-not-found.error";
import { UnauthorizedReservationAccessError } from "../use-cases/errors/unauthorized-reservation-access.error";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { ApiTags } from "@nestjs/swagger";
import { CancelReservationDoc } from "../docs/cancel-reservation.doc";
import { Roles } from "@/infra/auth/roles.decorator";
import { type IdParamDto, idParamSchema } from "@/infra/https/dtos/id-param.dto";
import { CurrentUser } from "@/infra/auth/current-user.decorator";
import { type UserPayload } from "@/infra/auth/jwt-strategy.service";
import { ReservationCompletedOrCanceled } from "../entities/errors/reservation-completed-or-canceled.error";

@Controller("/reservations/cancel/:id")
@ApiTags("reservations")
export class CancelReservationController {
  constructor(private cancelReservationUseCase: CancelReservationUseCase) {}
  
  @Patch()
  @HttpCode(204)
  @CancelReservationDoc()
  @Roles("ADMIN", "COMMON")
  @UsePipes()
  async handle(
    @Param("id", new ZodValidationPipe(idParamSchema)) reservationId: IdParamDto,
    @CurrentUser() userToken: UserPayload
  ) {
    const { sub: userId } = userToken;

    try {
      await this.cancelReservationUseCase.execute({
        userId,
        reservationId
      });

      return;
    } catch (error) {
      if (error instanceof UserNotFoundError || error instanceof ReservationNotFoundError) {
        throw new NotFoundException(error.message);
      }

      if (error instanceof UnauthorizedReservationAccessError) {
        throw new UnauthorizedException(error.message);
      }

      if (error instanceof ReservationCompletedOrCanceled) {
        throw new BadRequestException(error.message);
      }
      
      throw error;
    }
  }
}
