import { Controller, Get, HttpCode, Query, UsePipes } from "@nestjs/common";
import { FetchAllReservationUseCase } from "../use-cases/fetch-all-reservations.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type FetchReservationsQueryDTO, fetchReservationsQuerySchema } from "../dtos/fetch-reservations.dto";
import { Roles } from "@/infra/auth/roles.decorator";
import { ApiTags } from "@nestjs/swagger";

import { FetchAllReservationsDoc } from "../docs/fetch-all-reservations.doc";

@Controller("/reservations/all")
@ApiTags("reservations")
export class FetchAllReservationsController {
  constructor(private fetchAllReservationsUseCase: FetchAllReservationUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN")
  @FetchAllReservationsDoc()
  @UsePipes(new ZodValidationPipe(fetchReservationsQuerySchema))
  async handle(@Query() values: FetchReservationsQueryDTO) {
    const { page, status } = values;

    const { meta, reservations } = await this.fetchAllReservationsUseCase.execute({ page, status });

    return { meta, reservations };
  }
}
