import { Module } from "@nestjs/common";
import { CreateResourceController } from "./controllers/create-resource.controller";
import { CreateResourceUseCase } from "./use-cases/create-resource.use-case";
import { ResourcesRepository } from "./repositories/resources.repository";
import { PrismaResourcesRepository } from "./database/prisma/repositories/prisma-resources.repository";
import { FetchResourcesController } from "./controllers/fetch-resources.controller";
import { FetchResourcesUseCase } from "./use-cases/fetch-resources.use-case";
import { UsersModule } from "../users/users.module";

@Module({
  controllers: [
    CreateResourceController,
    FetchResourcesController
  ],
  providers: [
    CreateResourceUseCase,
    FetchResourcesUseCase,

    { provide: ResourcesRepository, useClass: PrismaResourcesRepository }
  ],
  imports: [UsersModule]
})
export class ResourcesModule {}
