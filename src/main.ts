import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { EnvService } from "./infra/env/env.service";
import { GlobalExceptionFilter } from "./infra/https/filters/global-filter-exception";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());

  const configService = app.get(EnvService);
  const port = configService.get("PORT");

  await app.listen(port);
}

void bootstrap();
