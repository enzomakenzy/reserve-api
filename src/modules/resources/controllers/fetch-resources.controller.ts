import { Controller, Get, HttpCode, Query, UsePipes } from "@nestjs/common";
import { FetchResourcesUseCase } from "../use-cases/fetch-resources.use-case";
import { Roles } from "@/infra/auth/roles.decorator";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type FetchResourcesQueryDTO, fetchResourcesQuerySchema } from "../dtos/fetch-resources.dto";
import { ApiTags } from "@nestjs/swagger";
import { FetchResourcesDoc } from "../docs/fetch-resources.doc";

@Controller("/resources")
@ApiTags("resources")
export class FetchResourcesController {
  constructor(private fetchResourcesUseCase: FetchResourcesUseCase) {}

  @Get()
  @HttpCode(200)
  @FetchResourcesDoc()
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
