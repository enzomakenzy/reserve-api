import { Controller, Get, HttpCode, Query, UseGuards, UsePipes } from "@nestjs/common";
import { FetchResourcesUseCase } from "../use-cases/fetch-resources.use-case";
import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import { RolesGuard } from "@/infra/auth/roles.guard";
import { Roles } from "@/infra/auth/roles.decorator";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type FetchResourcesQueryDTO, fetchResourcesQuerySchema } from "../dtos/fetch-resources.dto";

@Controller("/resources")
@UseGuards(JwtAuthGuard, RolesGuard)
export class FetchResourcesController {
  constructor(private fetchResourcesUseCase: FetchResourcesUseCase) {}

  @Get()
  @HttpCode(200)
  @Roles("ADMIN", "COMMON")
  @UsePipes(new ZodValidationPipe(fetchResourcesQuerySchema))
  async handle(@Query() values: FetchResourcesQueryDTO) {
    const { page, query, type } = values;
    
    const { meta, resources } = await this.fetchResourcesUseCase.execute({
      page,
      query,
      type
    });
   
    return {
      meta, 
      resources
    };
  }
}
