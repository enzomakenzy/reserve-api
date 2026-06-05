import { JwtAuthGuard } from "@/infra/auth/jwt-auth.guard";
import { RolesGuard } from "@/infra/auth/roles.guard";
import { BadRequestException, Body, Controller, HttpCode, Post, UseGuards, UsePipes } from "@nestjs/common";
import { CreateResourceUseCase } from "../use-cases/create-resource.use-case";
import { Roles } from "@/infra/auth/roles.decorator";
import { createResourceBodySchema, type CreateResourceBodyDTO } from "../dtos/create-resource.dto";
import { ZodValidationPipe } from "@/infra/pipes/zod-validation.pipe";
import { InvalidResourceTypeError } from "../use-cases/errors/invalid-resource-type.error";

@Controller("/resources")
@UseGuards(JwtAuthGuard, RolesGuard)
export class CreateResourceController {
  constructor(private createResourceUseCase: CreateResourceUseCase) {}

  @Post()
  @HttpCode(201)
  @Roles("ADMIN")
  @UsePipes(new ZodValidationPipe(createResourceBodySchema))
  async handle(@Body() body: CreateResourceBodyDTO) {
    try {
      const { name, type, isActive } = body;
      
      await this.createResourceUseCase.execute({
        name, 
        type,
        isActive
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
