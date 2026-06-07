import { DatabaseModule } from "@/infra/database/prisma.module";
import { Module } from "@nestjs/common";
import { UserFactory } from "./make-user";
import { ResourceFactory } from "./make-resource";

@Module({
  imports: [DatabaseModule],
  providers: [
    UserFactory,
    ResourceFactory    
  ],
  exports: [
    UserFactory,
    ResourceFactory
  ]
})
export class DatabaseFactoryModule {}
