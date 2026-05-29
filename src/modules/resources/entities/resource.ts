import { Resource as PrismaResource, ResourceType as PrismaResourceType } from "@/generated/prisma/client";
import { ResourceUncheckedCreateInput } from "@/generated/prisma/models";

export type Resource = PrismaResource;
export type CreateResourceData = ResourceUncheckedCreateInput;
export type ResourceType = PrismaResourceType;
