import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/prisma.module";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { EnvDTO } from "../env/env";
import { JwtStrategyService } from "./jwt-strategy.service";
import { APP_GUARD } from "@nestjs/core";
import { JwtAuthGuard } from "./jwt-auth.guard";
import { RolesGuard } from "./roles.guard";

@Module({
  imports: [
    DatabaseModule,
    PassportModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      global: true,
      useFactory(config: ConfigService<EnvDTO, true>) {
        const secret = config.get("JWT_SECRET", { infer: true });

        return {
          secret,
          signOptions: { algorithm: "HS256" }
        };
      }
    })
  ],
  providers: [
    JwtStrategyService,
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard }
  ]
})
export class AuthModule {}
