import { RESERVATIONS_PER_PAGE } from "@/infra/constants/reservations-per-page";
import { RESOURCES_PER_PAGE } from "@/infra/constants/resources-per-page";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Reservation, CreateReservationData } from "@/modules/reservations/entities/reservation";
import { FilterReservationParams, ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
import { Injectable } from "@nestjs/common";
import { PrismaReservationsMapper } from "../mappers/prisma-reservations.mapper";

@Injectable()
export class PrismaReservationsRepository implements ReservationsRepository {
  constructor(private prisma: PrismaService) {}
  
  async findById(id: string): Promise<Reservation | null> {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id }
    });

    if (!reservation) {
      return null;
    }

    return PrismaReservationsMapper.toDomain(reservation);
  }
  
  async findManyByUserId({ userId, page, status }: FilterReservationParams): Promise<{ items: Reservation[]; total: number; }> {
    const [reservations, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where: { userId, status },
        take: RESERVATIONS_PER_PAGE,
        skip: (page - 1) * RESOURCES_PER_PAGE
      }),

      this.prisma.reservation.count({ where: { userId, status } })
    ]);

    return {
      items: reservations.map((item) => PrismaReservationsMapper.toDomain(item)),
      total
    };
  }
  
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

    return PrismaReservationsMapper.toDomain(reservation);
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
    
    return PrismaReservationsMapper.toDomain(reservation);
  }

  async save(reservation: Reservation): Promise<Reservation> {
    const updatedReservation = await this.prisma.reservation.update({
      where: { id: reservation.id },
      data: {
        startDate: reservation.startDate,
        endDate: reservation.endDate,
        resourceId: reservation.resourceId,
        userId: reservation.userId,
        status: reservation.status
      }
    });

    return PrismaReservationsMapper.toDomain(updatedReservation);
  }
}
