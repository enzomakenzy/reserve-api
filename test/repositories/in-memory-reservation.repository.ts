import { CreateReservationData, Reservation } from "@/modules/reservations/entities/reservation";
import { ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
import { randomUUID } from "node:crypto";

export class InMemoryReservationRespository implements ReservationsRepository {
  public items: Reservation[] = [];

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
}
