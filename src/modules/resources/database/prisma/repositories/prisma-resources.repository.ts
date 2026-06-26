import { Prisma } from "@/generated/prisma/client";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { RESOURCES_PER_PAGE } from "@/common/constants/resources-per-page";
import { CreateResourceData, Resource } from "@/modules/resources/entities/resource";
import { FilterResourceParams, ResourcesRepository } from "@/modules/resources/repositories/resources.repository";
import { Injectable } from "@nestjs/common";
import { PrismaResourceMapper } from "../mappers/prisma-resources.mapper";

@Injectable()
export class PrismaResourcesRepository implements ResourcesRepository {
  constructor(private prisma: PrismaService) {}
  
  async findMany({ page, query, type }: FilterResourceParams): Promise<{ items: Resource[]; total: number; }> {
    const where: Prisma.ResourceWhereInput = {};

    if (query) {
      where.name = { contains: query, mode: "insensitive" };
    }

    if (type) {
      where.type = type;
    }

    const [resources, total] = await Promise.all([
      this.prisma.resource.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: RESOURCES_PER_PAGE,
        skip: (page - 1) * RESOURCES_PER_PAGE
      }),

      this.prisma.resource.count({
        where
      })
    ]);

    return {
      items: resources.map((item) => PrismaResourceMapper.toDomain(item)),
      total
    };
  }

  async findById(id: string): Promise<Resource | null> {
    const resource = await this.prisma.resource.findUnique({
      where: { id }
    });

    if (!resource) {
      return null;
    }

    return PrismaResourceMapper.toDomain(resource);
  }
  
  async create(resourceData: CreateResourceData): Promise<Resource> {
    const resource = await this.prisma.resource.create({
      data: {
        name: resourceData.name,
        type: resourceData.type
      }
    });

    return PrismaResourceMapper.toDomain(resource);
  }

  async save(resource: Resource): Promise<Resource> {
    const updatedResource = await this.prisma.resource.update({
      where: { id: resource.id },
      data: {
        name: resource.name,
        type: resource.type,
        isActive: resource.isActive
      }
    });

    return PrismaResourceMapper.toDomain(updatedResource);
  }
}
