import { Prisma, Reservation as PrismaReservation } from "@/generated/prisma/client";
import { Reservation } from "@/modules/reservations/entities/reservation";

export class PrismaReservationsMapper {
  static toDomain(raw: PrismaReservation): Reservation {
    return Reservation.create({
      id: raw.id,
      startDate: raw.startDate,
      endDate: raw.endDate,
      status: raw.status,
      resourceId: raw.resourceId,
      userId: raw.userId,
      createdAt: raw.createdAt
    });
  }

  static toPrisma(data: Reservation): Prisma.ReservationUncheckedCreateInput {
    return {
      id: data.id,
      startDate: data.startDate,
      endDate: data.endDate,
      status: data.status,
      resourceId: data.resourceId,
      userId: data.userId,
      createdAt: data.createdAt
    };
  }
}
