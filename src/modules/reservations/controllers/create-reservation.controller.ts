import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import { RolesGuard } from "@/infra/auth/roles.guard";
import { BadRequestException, Body, Controller, HttpCode, NotFoundException, Post, UseGuards, UsePipes } from "@nestjs/common";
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

@Controller("/reservations")
@UseGuards(JwtAuthGuard, RolesGuard)
export class CreateReservationController {
  constructor(private createReservationUseCase: CreateReservationUseCase) {}

  @Post()
  @HttpCode(201)
  @Roles("ADMIN", "COMMON")
  @UsePipes(new ZodValidationPipe(createReservationBodySchema))
  async handle(@Body() body: CreateReservationBodyDTO) {
    try {
      const { startDate, endDate, resourceId, userId } = body;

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
