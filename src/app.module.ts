import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { envSchema } from "./infra/env/env";
import { EnvModule } from "./infra/env/env.module";
import { CryptographyModule } from "./infra/cryptography/cryptography.module";

@Module({
  imports: [
    EnvModule,
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true
    }),
    CryptographyModule
  ],
  controllers: [],
  providers: []
})
export class AppModule {}
