import { Injectable } from "@nestjs/common";
import { ReservationsRepository } from "../repositories/reservations.repository";
import { UsersRepository } from "@/modules/users/repositories/users.repository";
import { Reservation, ReservationStatus } from "../entities/reservation";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { RESERVATIONS_PER_PAGE } from "@/common/constants/reservations-per-page";

interface FetchUserReservationsUseCaseRequest {
  userId: string;
  page?: number;
  status?: ReservationStatus;
}

interface FetchUserReservationsUseCaseResponse {
  meta: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
  reservations: Reservation[];
}

@Injectable()
export class FetchUserReservationsUseCase {
  constructor (
    private reservationsRepository: ReservationsRepository,
    private usersRespository: UsersRepository
  ) {}

  async execute({ userId, page = 1, status }: FetchUserReservationsUseCaseRequest): Promise<FetchUserReservationsUseCaseResponse> {
    if (page < 1) {
      page = 1;
    }

    const user = await this.usersRespository.findById(userId);

    if (!user) {
      throw new UserNotFoundError();
    }

    const { items, total } = await this.reservationsRepository.findManyByUserId({
      userId,
      page,
      status
    });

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
