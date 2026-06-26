import { RESERVATIONS_PER_PAGE } from "@/common/constants/reservations-per-page";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Reservation, CreateReservationData } from "@/modules/reservations/entities/reservation";
import { FilterReservationParams, FilterUserReservationParams, ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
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

  async findByResourceIdAndDate(resourceId: string, date: Date): Promise<Reservation[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const reservations = await this.prisma.reservation.findMany({
      where: {
        resourceId,
        status: { not: "CANCELED" },
        startDate: { lte: endOfDay },
        endDate: { gte: startOfDay }
      }
    });

    return reservations.map((item) => PrismaReservationsMapper.toDomain(item));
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
  
  async findMany({ page, status }: FilterReservationParams): Promise<{ items: Reservation[]; total: number; }> {
    const [reservations, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where: { status },
        take: RESERVATIONS_PER_PAGE,
        skip: (page - 1) * RESERVATIONS_PER_PAGE
      }),

      this.prisma.reservation.count({ where: { status } })
    ]);

    return {
      items: reservations.map((item) => PrismaReservationsMapper.toDomain(item)),
      total
    };
  }

  async findManyByUserId({ userId, page, status }: FilterUserReservationParams): Promise<{ items: Reservation[]; total: number; }> {
    const [reservations, total] = await Promise.all([
      this.prisma.reservation.findMany({
        where: { userId, status },
        take: RESERVATIONS_PER_PAGE,
        skip: (page - 1) * RESERVATIONS_PER_PAGE
      }),

      this.prisma.reservation.count({ where: { userId, status } })
    ]);

    return {
      items: reservations.map((item) => PrismaReservationsMapper.toDomain(item)),
      total
    };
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
