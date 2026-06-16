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

  static create(data: {
    id: string;
    startDate: Date;
    endDate: Date;
    status: ReservationStatus;
    userId: string;
    resourceId: string;
    createdAt: Date;
  }) {
    const revervation = new Reservation();

    revervation.id = data.id;
    revervation.startDate = data.startDate;
    revervation.endDate = data.endDate;
    revervation.status = data.status;
    revervation.userId = data.userId;
    revervation.resourceId = data.resourceId;
    revervation.createdAt = data.createdAt;

    return revervation;
  }
}
