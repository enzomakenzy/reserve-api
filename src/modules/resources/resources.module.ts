import { Module } from "@nestjs/common";
import { CreateResourceController } from "./controllers/create-resource.controller";
import { CreateResourceUseCase } from "./use-cases/create-resource.use-case";
import { ResourcesRepository } from "./repositories/resources.repository";
import { PrismaResourcesRepository } from "./database/prisma/repositories/prisma-resources.repository";

@Module({
  controllers: [
    CreateResourceController
  ],
  providers: [
    CreateResourceUseCase,

    { provide: ResourcesRepository, useClass: PrismaResourcesRepository }
  ],
})
export class ResourcesModule {}
