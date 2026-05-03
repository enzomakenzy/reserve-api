import { DatabaseModule } from "@/infra/database/prisma.module";
import { Module } from "@nestjs/common";
import { UserFactory } from "./make-user";

@Module({
  imports: [DatabaseModule],
  providers: [
    UserFactory
  ],
  exports: [
    UserFactory
  ]
})
export class DatabaseFactoryModule {}
