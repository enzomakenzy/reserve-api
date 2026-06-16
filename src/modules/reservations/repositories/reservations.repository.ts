import { CreateReservationData, Reservation } from "../entities/reservation";

export abstract class ReservationsRepository {
  abstract findConflict(resourceId: string, startDate: Date, endDate: Date): Promise<Reservation | null>;
  abstract create(data: CreateReservationData): Promise<Reservation>;
}
