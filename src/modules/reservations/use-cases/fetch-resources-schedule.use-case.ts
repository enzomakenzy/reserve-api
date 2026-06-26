import { Injectable } from "@nestjs/common";
import { Reservation } from "../entities/reservation";
import { ReservationsRepository } from "../repositories/reservations.repository";
import { ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";

interface FetchResourcesScheduleUseCaseRequest {
  resourceId: string;
  date?: Date;
}

interface FetchResourcesScheduleUseCaseResponse {
  reservations: Reservation[];
}

@Injectable()
export class FetchResourcesScheduleUseCase {
  constructor(
    private reservationsRepository: ReservationsRepository,
    private resourcesRepository: ResourcesRepository
  ) {}

  async execute({ resourceId, date }: FetchResourcesScheduleUseCaseRequest): Promise<FetchResourcesScheduleUseCaseResponse> {
    const resource = await this.resourcesRepository.findById(resourceId);

    if (!resource) {
      throw new ResourceNotFoundError();
    }

    const searchDate = date ?? new Date();

    const reservations = await this.reservationsRepository.findByResourceIdAndDate(resourceId, searchDate);

    return { reservations };
  }
}
