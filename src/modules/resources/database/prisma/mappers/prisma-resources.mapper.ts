import { Prisma, Resource as PrismaResource } from "@/generated/prisma/client";
import { Resource } from "@/modules/resources/entities/resource";

export class PrismaResourceMapper {
  static toDomain(raw: PrismaResource): Resource {
    return Resource.create({
      id: raw.id,
      name: raw.name,
      type: raw.type,
      isActive: raw.isActive,
      createdAt: raw.createdAt
    });
  }

  static toPrisma(data: Resource): Prisma.ResourceUncheckedCreateInput {
    return {
      id: data.id,
      name: data.name,
      type: data.type,
      isActive: data.isActive,
      createdAt: data.createdAt
    };
  }
}
