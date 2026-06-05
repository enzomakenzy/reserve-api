import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { CreateResourceData, Resource } from "@/modules/resources/entities/resource";
import { ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaResourcesRepository implements ResourcesRepository {
  constructor(private prisma: PrismaService) {}
  
  async create(resourceData: CreateResourceData): Promise<Resource> {
    const resource = await this.prisma.resource.create({
      data: {
        name: resourceData.name,
        type: resourceData.type,
        isActive: resourceData.isActive,
      }
    });

    return resource;
  }
}
