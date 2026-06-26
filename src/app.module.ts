import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { envSchema } from "./infra/env/env";
import { EnvModule } from "./infra/env/env.module";
import { CryptographyModule } from "./infra/cryptography/cryptography.module";
import { UsersModule } from "./modules/users/users.module";
import { DatabaseModule } from "./infra/database/prisma.module";
import { AuthModule } from "./infra/auth/auth.module";
import { ResourcesModule } from "./modules/resources/resources.module";
import { ReservationsModule } from "./modules/reservations/reservations.module";
import { APP_GUARD } from "@nestjs/core";
import { JwtAuthGuard } from "./infra/auth/jwt-auth.guard";
import { ScheduleModule } from "@nestjs/schedule";

@Module({
  imports: [
    EnvModule,
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true
    }),
    ScheduleModule.forRoot(),
    DatabaseModule,
    AuthModule,
    CryptographyModule,
    UsersModule,
    ResourcesModule,
    ReservationsModule
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    }
  ]
})
export class AppModule {}
