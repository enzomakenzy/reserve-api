import { RESERVATIONS_PER_PAGE } from "@/infra/constants/reservations-per-page";
import { CreateReservationData, Reservation } from "@/modules/reservations/entities/reservation";
import { FilterReservationParams, ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
import { randomUUID } from "crypto";

export class InMemoryReservationRespository implements ReservationsRepository {
  public items: Reservation[] = [];
  
  async findById(id: string): Promise<Reservation | null> {
    const reservation = this.items.find((item) => item.id === id);

    if (!reservation) {
      return null;
    }

    return reservation;
  }
  
  async findConflict(resourceId: string, startDate: Date, endDate: Date): Promise<Reservation | null> {
    const reservation = this.items.find((item) => (
      item.resourceId === resourceId &&
      item.status !== "CANCELED" &&
      item.startDate < endDate &&
      item.endDate > startDate
    ));

    if (!reservation) {
      return null;
    }

    return reservation;
  }
  
  async findManyByUserId({ userId, page, status }: FilterReservationParams): Promise<{ items: Reservation[]; total: number; }> {
    let filteredItems = this.items.filter((item) => item.userId === userId);

    if (status) {
      filteredItems = filteredItems.filter((item) => item.status === status);
    }

    const total = filteredItems.length;
    const safePage = Math.max(1, page);
    const startIndex = (safePage - 1) * RESERVATIONS_PER_PAGE;
    const endIndex = startIndex + RESERVATIONS_PER_PAGE;
    const items = filteredItems.slice(startIndex, endIndex);
    return { items, total };
  }

  async create({ startDate, endDate, resourceId, userId }: CreateReservationData): Promise<Reservation> {
    const reservation = Reservation.create({
      startDate,
      endDate,
      userId,
      resourceId,
      id: randomUUID(),
      status: "PENDING",
      createdAt: new Date()
    });

    this.items.push(reservation);

    return reservation;
  }

  async save(reservation: Reservation): Promise<Reservation> {
    const reservationIndex = this.items.findIndex((item) => item.id === reservation.id);

    this.items[reservationIndex] = reservation;

    return reservation;
  }
}
