import { BadRequestException, Body, Controller, HttpCode, NotFoundException, Post } from "@nestjs/common";
import { CreateReservationUseCase } from "../use-cases/create-reservation.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type CreateReservationBodyDTO, createReservationBodySchema } from "../dtos/create-reservation.dto";
import { StartDateAfterCurrentDateError } from "../use-cases/errors/start-date-after-current-date.error";
import { EndDateAfterStartDateError } from "../use-cases/errors/end-date-before-start-date.error";
import { ResourceInactiveError } from "../use-cases/errors/resource-inactive.error";
import { ResourceAlreadyUsedError } from "../use-cases/errors/resource-already-used.error";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";
import { Roles } from "@/infra/auth/roles.decorator";
import { CurrentUser } from "@/infra/auth/current-user.decorator";
import { type UserPayload } from "@/infra/auth/jwt-strategy.service";
import { ApiTags } from "@nestjs/swagger";
import { CreateReservationDoc } from "../docs/create-reservation.doc";

@Controller("/reservations")
@ApiTags("reservations")
export class CreateReservationController {
  constructor(private createReservationUseCase: CreateReservationUseCase) {}

  @Post()
  @HttpCode(201)
  @CreateReservationDoc()
  @Roles("ADMIN", "COMMON")
  async handle(
    @Body(new ZodValidationPipe(createReservationBodySchema)) body: CreateReservationBodyDTO, 
    @CurrentUser() user: UserPayload
  ) {
    try {
      const { startDate, endDate, resourceId } = body;
      const { sub: userId } = user;

      await this.createReservationUseCase.execute({
        startDate,
        endDate,
        resourceId,
        userId
      });

      return;
    } catch (error) {
      if (
        error instanceof StartDateAfterCurrentDateError || 
        error instanceof EndDateAfterStartDateError || 
        error instanceof ResourceInactiveError || 
        error instanceof ResourceAlreadyUsedError
      ) {
        throw new BadRequestException(error.message);
      }

      if (
        error instanceof UserNotFoundError || 
        error instanceof ResourceNotFoundError
      ) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
