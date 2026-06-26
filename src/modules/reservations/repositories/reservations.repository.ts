import { CreateReservationData, Reservation, ReservationStatus } from "../entities/reservation";

export interface FilterReservationParams {
  page: number;
  status?: ReservationStatus; 
}

export interface FilterUserReservationParams {
  userId: string;
  page: number;
  status?: ReservationStatus; 
}

export abstract class ReservationsRepository {
  abstract findById(id: string): Promise<Reservation | null>;
  abstract findConflict(resourceId: string, startDate: Date, endDate: Date): Promise<Reservation | null>;
  abstract findByResourceIdAndDate(resourceId: string, date: Date): Promise<Reservation[]>;
  abstract findMany(params: FilterReservationParams): Promise<{ items: Reservation[], total: number }>;
  abstract findManyByUserId(params: FilterUserReservationParams): Promise<{ items: Reservation[], total: number }>;
  abstract create(data: CreateReservationData): Promise<Reservation>;
  abstract save(reservation: Reservation): Promise<Reservation>;
}
