import { Controller, HttpCode, NotFoundException, Param, Patch } from "@nestjs/common";
import { ToggleResourceUseCase } from "../use-cases/toggle-resource.use-case";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { type IdParamDto, idParamSchema } from "@/infra/https/dtos/id-param.dto";
import { ResourceNotFoundError } from "../use-cases/errors/resource-not-found.error";

@Controller("/resources/toggle/:id")
export class ToggleResourceController {
  constructor(private toggleResourceUseCase: ToggleResourceUseCase) {}

  @Patch()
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
