import { Injectable } from "@nestjs/common";
import { Reservation } from "../entities/reservation";
import { ReservationsRepository } from "../repositories/reservations.repository";
import { UsersRepository } from "@/modules/users/repositories/users.repository";
import { ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { StartDateAfterCurrentDateError } from "./errors/start-date-after-current-date.error";
import { EndDateAfterStartDateError } from "./errors/end-date-before-start-date.error";
import { ResourceInactiveError } from "./errors/resource-inactive.error";
import { ResourceAlreadyUsedError } from "./errors/resource-already-used.error";

interface CreateReservationUseCaseRequest {
  startDate: Date;
  endDate: Date;
  userId: string;
  resourceId: string;
}

interface CreateReservationUseCaseResponse {
  reservation: Reservation;
}

@Injectable()
export class CreateReservationUseCase {
  constructor(
    private reservationRepository: ReservationsRepository,
    private usersRepository: UsersRepository,
    private resourcesRepository: ResourcesRepository
  ) {}

  async execute({ startDate, endDate, userId, resourceId }: CreateReservationUseCaseRequest): Promise<CreateReservationUseCaseResponse> {
    if (startDate < new Date()) {
      throw new StartDateAfterCurrentDateError();
    }
    
    if (endDate < startDate) {
      throw new EndDateAfterStartDateError();
    }

    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new UserNotFoundError();
    }

    const resource = await this.resourcesRepository.findById(resourceId);
 
    if (!resource) {
      throw new ResourceNotFoundError();
    }

    if (!resource.isActive) {
      throw new ResourceInactiveError();
    }

    const conflicting = await this.reservationRepository.findConflict(resource.id, startDate, endDate);

    if (conflicting) {
      throw new ResourceAlreadyUsedError();
    }

    const reservation = await this.reservationRepository.create({
      startDate,
      endDate,
      userId,
      resourceId
    });

    return {
      reservation
    };
  }
}
