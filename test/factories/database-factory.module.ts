import { DatabaseModule } from "@/infra/database/prisma.module";
import { Module } from "@nestjs/common";
import { UserFactory } from "./make-user";
import { ResourceFactory } from "./make-resource";
import { ReservationFactory } from "./make-reservation";

@Module({
  imports: [DatabaseModule],
  providers: [
    UserFactory,
    ResourceFactory,
    ReservationFactory
  ],
  exports: [
    UserFactory,
    ResourceFactory,
    ReservationFactory
  ]
})
export class DatabaseFactoryModule {}
