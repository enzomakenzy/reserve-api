import { RESERVATIONS_PER_PAGE } from "@/common/constants/reservations-per-page";
import { CreateReservationData, Reservation } from "@/modules/reservations/entities/reservation";
import { FilterReservationParams, FilterUserReservationParams, ReservationsRepository } from "@/modules/reservations/repositories/reservations.repository";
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

  async findByResourceIdAndDate(resourceId: string, date: Date): Promise<Reservation[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const reservations = this.items.filter((item) => {
      return (
        item.status !== "CANCELED" && 
        resourceId === item.resourceId && 
        item.startDate <= endOfDay && 
        item.endDate >= startOfDay
      ); 
    });

    return reservations;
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

  async findMany({ page, status }: FilterReservationParams): Promise<{ items: Reservation[]; total: number; }> {
    let filteredItems = this.items;
    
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
  
  async findManyByUserId({ userId, page, status }: FilterUserReservationParams): Promise<{ items: Reservation[]; total: number; }> {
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

  async create(data: CreateReservationData): Promise<Reservation> {
    const reservation = Reservation.create({
      id: randomUUID(),
      status: "PENDING",
      createdAt: new Date(),
      ...data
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
