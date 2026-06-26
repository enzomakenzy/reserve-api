import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";

@Injectable()
export class UpdateReservationStatusCron {
  private readonly logger = new Logger(UpdateReservationStatusCron.name);

  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async handle() {
    const nowDate = new Date();

    const activateReservationsCount = await this.prisma.reservation.updateMany({
      where: {
        status: "PENDING",
        startDate: { lte: nowDate }
      },
      data: {
        status: "ACTIVE"
      }
    });

    const completedReservationsCount = await this.prisma.reservation.updateMany({
      where: {
        status: "ACTIVE",
        endDate: { lte: nowDate }
      },
      data: {
        status: "COMPLETED"
      }
    });

    if (activateReservationsCount.count > 0 || completedReservationsCount.count > 0) {
      this.logger.log(`Reservations updated - Activated: ${activateReservationsCount.count}, Completed: ${completedReservationsCount.count}`);
    }
  }
}
