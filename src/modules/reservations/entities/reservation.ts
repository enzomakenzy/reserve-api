import { ReservationCompletedOrCanceled } from "./errors/reservation-completed-or-canceled.error";

export type ReservationStatus = "PENDING" | "ACTIVE" | "CANCELED" | "COMPLETED";

export interface CreateReservationData {
  startDate: Date;
  endDate: Date;
  userId: string;
  resourceId: string;
}

export class Reservation {
  id: string;
  startDate: Date;
  endDate: Date;
  status: ReservationStatus;
  userId: string;
  resourceId: string;
  createdAt: Date;

  public cancelReservation() {
    if (this.status === "COMPLETED" || this.status === "CANCELED") {
      throw new ReservationCompletedOrCanceled();
    }

    this.status = "CANCELED";
  }

  static create(data: {
    id: string;
    startDate: Date;
    endDate: Date;
    status: ReservationStatus;
    userId: string;
    resourceId: string;
    createdAt: Date;
  }) {
    const reservation = new Reservation();

    reservation.id = data.id;
    reservation.startDate = data.startDate;
    reservation.endDate = data.endDate;
    reservation.status = data.status;
    reservation.userId = data.userId;
    reservation.resourceId = data.resourceId;
    reservation.createdAt = data.createdAt;

    return reservation;
  }
}
