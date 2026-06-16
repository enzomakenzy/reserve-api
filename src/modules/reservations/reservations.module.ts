import { Module } from "@nestjs/common";
import { UsersModule } from "../users/users.module";
import { ResourcesModule } from "../resources/resources.module";
import { CreateReservationController } from "./controllers/create-reservation.controller";
import { ReservationsRepository } from "./repositories/reservations.repository";
import { PrismaReservationsRepository } from "./database/prisma/repositories/prisma-reservations.repository";
import { CreateReservationUseCase } from "./use-cases/create-reservation.use-case";

@Module({
  imports: [
    UsersModule,
    ResourcesModule
  ],
  controllers: [
    CreateReservationController
  ],
  providers: [
    CreateReservationUseCase,

    { provide: ReservationsRepository, useClass: PrismaReservationsRepository }
  ]
})
export class ReservationsModule {}
