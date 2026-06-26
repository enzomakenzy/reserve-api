import { Controller, Get, HttpCode, NotFoundException, Param, Query, UsePipes } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { FetchResourcesScheduleUseCase } from "../use-cases/fetch-resources-schedule.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type IdParamDto, idParamSchema } from "@/infra/https/dtos/id-param.dto";
import { Roles } from "@/infra/auth/roles.decorator";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";
import { ResourcesSchedulePresenter } from "../presenters/resources-schedule.presenter";
import * as z from "zod";
import { FetchResourcesScheduleDoc } from "../docs/fetch-resources-schedule.doc";

const queryDateSchema = z.coerce.date("Invalid date").optional();
type QueryDateDto = z.infer<typeof queryDateSchema>; 

@Controller("/resources/:id/schedule")
@ApiTags("reservations")
export class FetchResourcesScheduleController {
  constructor(private fetchResourcesSchedule: FetchResourcesScheduleUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN", "COMMON")
  @FetchResourcesScheduleDoc()
  async handle(
    @Param("id", new ZodValidationPipe(idParamSchema)) resourceId: IdParamDto,
    @Query("date", new ZodValidationPipe(queryDateSchema)) date?: QueryDateDto
  ) {
    try {
      const { reservations } = await this.fetchResourcesSchedule.execute({ 
        resourceId, 
        date
      });

      return reservations.map((item) => ResourcesSchedulePresenter.toHTTP(item));
    } catch (error) {
      if (error instanceof ResourceNotFoundError) {
        throw new NotFoundException();
      }

      throw error;
    }
  }
}
