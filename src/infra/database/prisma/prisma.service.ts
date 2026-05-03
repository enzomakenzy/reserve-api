import { PrismaClient } from "@/generated/prisma/client";
import { EnvService } from "@/infra/env/env.service";
import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(env: EnvService) {
    const connectionString = env.get("DATABASE_URL");

    const schema = env.get("DATABASE_SCHEMA") || "public";

    const adapter = new PrismaPg(
      { connectionString },
      { schema }
    );

    super({
      adapter
    });
  }

  onModuleInit() {
    return this.$connect();
  }

  onModuleDestroy() {
    return this.$disconnect();
  }
}
