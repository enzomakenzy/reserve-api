import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Resource } from "@/modules/resources/entities/resource";
import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeResource(override: Partial<Resource> = {}): Resource {
  const resource = Resource.create({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    type: "EQUIPMENT",
    isActive: true,
    createdAt: new Date(),
    ...override
  });

  return resource;
}

@Injectable() 
export class ResourceFactory {
  constructor(private prisma: PrismaService) {}

  async makePrismaResource(data: Partial<Resource> = {}) {
    const resource = makeResource(data);

    await this.prisma.resource.create({
      data: resource
    });

    return resource;
  }
}
