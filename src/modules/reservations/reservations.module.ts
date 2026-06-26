import { Module } from "@nestjs/common";
import { UsersModule } from "../users/users.module";
import { ResourcesModule } from "../resources/resources.module";
import { CreateReservationController } from "./controllers/create-reservation.controller";
import { ReservationsRepository } from "./repositories/reservations.repository";
import { PrismaReservationsRepository } from "./database/prisma/repositories/prisma-reservations.repository";
import { CreateReservationUseCase } from "./use-cases/create-reservation.use-case";
import { FetchUserReservationsController } from "./controllers/fetch-user-reservations.controller";
import { FetchUserReservationsUseCase } from "./use-cases/fetch-user-reservations.use-case";
import { CancelReservationController } from "./controllers/cancel-reservation.controller";
import { CancelReservationUseCase } from "./use-cases/cancel-reservation.use-case";
import { UpdateReservationStatusCron } from "./cron/update-reservation-status-cron.service";

@Module({
  imports: [
    UsersModule,
    ResourcesModule
  ],
  controllers: [
    CreateReservationController,
    FetchUserReservationsController,
    CancelReservationController
  ],
  providers: [
    CreateReservationUseCase,
    FetchUserReservationsUseCase,
    CancelReservationUseCase,
    UpdateReservationStatusCron,

    { provide: ReservationsRepository, useClass: PrismaReservationsRepository }
  ]
})
export class ReservationsModule {}
