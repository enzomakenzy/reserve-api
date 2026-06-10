import { Injectable } from "@nestjs/common";
import { ResourcesRepository } from "../repositories/resources.repository";
import { ResourceNotFoundError } from "./errors/resource-not-found.error";
import { Resource } from "../entities/resource";

interface ToggleResourceUseCaseRequest {
  resourceId: string;
}

interface ToggleResourceUseCaseResponse {
  resource: Resource;
}

@Injectable()
export class ToggleResourceUseCase {
  constructor(private resourcesRepository: ResourcesRepository) {}

  async execute({ resourceId }: ToggleResourceUseCaseRequest): Promise<ToggleResourceUseCaseResponse> {
    const resource = await this.resourcesRepository.findById(resourceId);

    if (!resource) {
      throw new ResourceNotFoundError();
    }

    resource.toggle();

    await this.resourcesRepository.save(resource);

    return { resource };
  }
}
