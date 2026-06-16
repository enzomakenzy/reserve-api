import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Reservation, CreateReservationData } from "@/modules/reservations/entities/reservation";
import { ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaReservationsRepository implements ReservationsRepository {
  constructor(private prisma: PrismaService) {}
  
  async findConflict(resourceId: string, startDate: Date, endDate: Date): Promise<Reservation | null> {
    const reservation = await this.prisma.reservation.findFirst({
      where: {
        resourceId,
        status: { not: "CANCELED" },
        startDate: { lt: endDate },
        endDate: { gt: startDate }
      }
    });

    if (!reservation) {
      return null;
    }

    return reservation;
  }

  async create({ startDate, endDate, resourceId, userId }: CreateReservationData): Promise<Reservation> {
    const reservation = await this.prisma.reservation.create({
      data: {
        startDate,
        endDate,
        resourceId,
        userId
      }
    });

    return reservation;
  }
}
