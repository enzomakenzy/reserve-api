import { Controller, HttpCode, NotFoundException, Param, Patch } from "@nestjs/common";
import { ToggleResourceUseCase } from "../use-cases/toggle-resource.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type IdParamDto, idParamSchema } from "@/infra/https/dtos/id-param.dto";
import { ResourceNotFoundError } from "../use-cases/errors/resource-not-found.error";
import { ApiTags } from "@nestjs/swagger";
import { Roles } from "@/infra/auth/roles.decorator";
import { ToggleResourceDoc } from "../docs/toggle-resource.doc";

@Controller("/resources/toggle/:id")
@ApiTags("resources")
export class ToggleResourceController {
  constructor(private toggleResourceUseCase: ToggleResourceUseCase) {}

  @Patch()
  @Roles("ADMIN")
  @ToggleResourceDoc()
  @HttpCode(204)
  async handle(@Param("id", new ZodValidationPipe(idParamSchema)) id: IdParamDto) {
    try {
      await this.toggleResourceUseCase.execute({ resourceId: id });
      
      return;
    } catch (error) {
      if (error instanceof ResourceNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
