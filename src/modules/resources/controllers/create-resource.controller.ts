import { BadRequestException, Body, Controller, HttpCode, Post, UsePipes } from "@nestjs/common";
import { CreateResourceUseCase } from "../use-cases/create-resource.use-case";
import { Roles } from "@/infra/auth/roles.decorator";
import { createResourceBodySchema, type CreateResourceBodyDTO } from "../dtos/create-resource.dto";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { InvalidResourceTypeError } from "../use-cases/errors/invalid-resource-type.error";
import { ApiTags } from "@nestjs/swagger";
import { CreateResourceDoc } from "../docs/create-resource.doc";

@Controller("/resources")
@ApiTags("resources")
export class CreateResourceController {
  constructor(private createResourceUseCase: CreateResourceUseCase) {}

  @Post()
  @HttpCode(201)
  @CreateResourceDoc()
  @Roles("ADMIN")
  @UsePipes(new ZodValidationPipe(createResourceBodySchema))
  async handle(@Body() body: CreateResourceBodyDTO) {
    try {
      const { name, type } = body;
      
      await this.createResourceUseCase.execute({
        name, 
        type
      });

      return;
    } catch (error) {
      if (error instanceof InvalidResourceTypeError) {
        throw new BadRequestException(error.message);
      }
      
      throw error;
    }
  }
}
