import { CreateReservationData, Reservation, ReservationStatus } from "../entities/reservation";

export interface FilterReservationParams {
  userId: string;
  page: number;
  status?: ReservationStatus; 
}

export abstract class ReservationsRepository {
  abstract findManyByUserId(params: FilterReservationParams): Promise<{ items: Reservation[], total: number }>;
  abstract findById(id: string): Promise<Reservation | null>;
  abstract findConflict(resourceId: string, startDate: Date, endDate: Date): Promise<Reservation | null>;
  abstract create(data: CreateReservationData): Promise<Reservation>;
  abstract save(reservation: Reservation): Promise<Reservation>;
}
