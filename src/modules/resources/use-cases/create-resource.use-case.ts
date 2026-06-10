import { Injectable } from "@nestjs/common";
import { Resource, ResourceType } from "../entities/resource";
import { ResourcesRepository } from "../repositories/resources.repository";
import { InvalidResourceTypeError } from "./errors/invalid-resource-type.error";

interface CreateResourceUseCaseRequest {
  name: string;
  type: ResourceType;
} 

interface CreateResourceUseCaseResponse {
  resource: Resource;
}

@Injectable()
export class CreateResourceUseCase {
  constructor(private resourcesRepository: ResourcesRepository) {}

  async execute({ name, type }: CreateResourceUseCaseRequest): Promise<CreateResourceUseCaseResponse> {
    if (type !== "ROOM" && type !== "EQUIPMENT") {
      throw new InvalidResourceTypeError();
    }

    const resource = await this.resourcesRepository.create({
      name,
      type,
    });

    return { resource };
  } 
}
