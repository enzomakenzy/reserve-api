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
import { FetchAllReservationsController } from "./controllers/fetch-all-reservations.controller";
import { FetchAllReservationUseCase } from "./use-cases/fetch-all-reservations.use-case";
import { FetchResourcesScheduleController } from "./controllers/fetch-resources-schedule.controller";
import { FetchResourcesScheduleUseCase } from "./use-cases/fetch-resources-schedule.use-case";
import { UpdateReservationStatusCron } from "./cron/update-reservation-status-cron.service";

@Module({
  imports: [
    UsersModule,
    ResourcesModule
  ],
  controllers: [
    CreateReservationController,
    FetchUserReservationsController,
    CancelReservationController,
    FetchAllReservationsController,
    FetchResourcesScheduleController
  ],
  providers: [
    CreateReservationUseCase,
    FetchUserReservationsUseCase,
    CancelReservationUseCase,
    FetchAllReservationUseCase,
    FetchResourcesScheduleUseCase,
    UpdateReservationStatusCron,

    { provide: ReservationsRepository, useClass: PrismaReservationsRepository }
  ]
})
export class ReservationsModule {}
