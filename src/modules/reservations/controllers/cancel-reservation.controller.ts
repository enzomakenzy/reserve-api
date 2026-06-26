import { Body, Controller, HttpCode, NotFoundException, Patch, UnauthorizedException, UsePipes } from "@nestjs/common";
import { CancelReservationUseCase } from "../use-cases/cancel-reservation.use-case";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ReservationNotFoundError } from "../use-cases/errors/reservation-not-found.error";
import { UnauthorizedReservationAccessError } from "../use-cases/errors/unauthorized-reservation-access.error";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CancelReservationBodyDTO, cancelReservationBodySchema } from "../dtos/cancel-reservation.dto";

@Controller("/reservations/cancel")
export class CancelReservationController {
  constructor(private cancelReservationUseCase: CancelReservationUseCase) {}
  
  @Patch()
  @HttpCode(204)
  @UsePipes(new ZodValidationPipe(cancelReservationBodySchema))
  async handle(@Body() body: CancelReservationBodyDTO) {
    try {
      const { reservationId, userId } = body;

      await this.cancelReservationUseCase.execute({
        reservationId,
        userId
      });

      return;
    } catch (error) {
      if (error instanceof UserNotFoundError || error instanceof ReservationNotFoundError) {
        throw new NotFoundException(error.message);
      }

      if (error instanceof UnauthorizedReservationAccessError) {
        throw new UnauthorizedException(error.message);
      }
      
      throw error;
    }
  }
}
