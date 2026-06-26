import { Injectable } from "@nestjs/common";
import { Reservation, ReservationStatus } from "../entities/reservation";
import { ReservationsRepository } from "../repositories/reservations.repository";
import { RESERVATIONS_PER_PAGE } from "@/common/constants/reservations-per-page";

interface FetchAllReservationsUseCaseRequest {
  page?: number;
  status?: ReservationStatus;
}

interface FetchAllReservationsUseCaseResponse {
  meta: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
  reservations: Reservation[];
}

@Injectable()
export class FetchAllReservationUseCase {
  constructor(
    private reservationsRepository: ReservationsRepository
  ) {}

  async execute({ page = 1, status }: FetchAllReservationsUseCaseRequest = {}): Promise<FetchAllReservationsUseCaseResponse> {
    const { items, total } = await this.reservationsRepository.findMany({ page, status });

    return {
      meta: {
        page,
        perPage: RESERVATIONS_PER_PAGE,
        total,
        totalPages: Math.ceil(total / RESERVATIONS_PER_PAGE)
      },
      reservations: items
    };
  }
}
