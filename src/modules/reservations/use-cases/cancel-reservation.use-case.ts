import { Injectable } from "@nestjs/common";
import { ReservationsRepository } from "../repositories/reservations.repository";
import { UsersRepository } from "@/modules/users/repositories/users.repository";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ReservationNotFoundError } from "./errors/reservation-not-found.error";
import { UnauthorizedReservationAccessError } from "./errors/unauthorized-reservation-access.error";
import { Reservation } from "../entities/reservation";

interface CancelReservationUseCaseRequest {
  userId: string;
  reservationId: string;
}

interface CancelReservationUseCaseResponse {
  reservation: Reservation;
}

@Injectable() 
export class CancelReservationUseCase {
  constructor(
    private reservationsRepository: ReservationsRepository,
    private usersRepository: UsersRepository
  ) {}

  async execute({ userId, reservationId }: CancelReservationUseCaseRequest): Promise<CancelReservationUseCaseResponse> {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new UserNotFoundError();
    }

    const reservation = await this.reservationsRepository.findById(reservationId);

    if (!reservation) {
      throw new ReservationNotFoundError();
    }

    if (userId !== reservation.userId && user.role !== "ADMIN") {
      throw new UnauthorizedReservationAccessError();
    }

    reservation.cancelReservation();

    await this.reservationsRepository.save(reservation);

    return { reservation };
  }
}
