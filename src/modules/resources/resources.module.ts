import { Module } from "@nestjs/common";
import { CreateResourceController } from "./controllers/create-resource.controller";
import { CreateResourceUseCase } from "./use-cases/create-resource.use-case";
import { ResourcesRepository } from "./repositories/resources.repository";
import { PrismaResourcesRepository } from "./database/prisma/repositories/prisma-resources.repository";
import { FetchResourcesController } from "./controllers/fetch-resources.controller";
import { FetchResourcesUseCase } from "./use-cases/fetch-resources.use-case";
import { UsersModule } from "../users/users.module";
import { ToggleResourceController } from "./controllers/toggle-resource.controller";
import { ToggleResourceUseCase } from "./use-cases/toggle-resource.use-case";

@Module({
  controllers: [
    CreateResourceController,
    FetchResourcesController,
    ToggleResourceController
  ],
  providers: [
    CreateResourceUseCase,
    FetchResourcesUseCase,
    ToggleResourceUseCase,

    { provide: ResourcesRepository, useClass: PrismaResourcesRepository }
  ],
  imports: [UsersModule],
  exports: [
    ResourcesRepository
  ]
})
export class ResourcesModule {}
