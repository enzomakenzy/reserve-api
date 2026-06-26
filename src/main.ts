import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { EnvService } from "./infra/env/env.service";
import { GlobalExceptionFilter } from "./infra/https/filters/global-filter-exception";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());

  const configService = app.get(EnvService);
  const port = configService.get("PORT");

  const config = new DocumentBuilder()
    .setTitle("Reserve API")
    .setDescription("Documentação completa das rotas do sistema de reservas de recursos e equipamentos.")
    .setVersion("1.0")
    .addTag("auth", "Endpoints de autenticação e login.")
    .addTag("users", "Gerenciamento de usuários (criação de contas e busca de perfil).")
    .addTag("resources", "Gestão dos recursos disponíveis para reserva (salas e equipamentos).")
    .addTag("reservations", "Operações relacionadas à criação, listagem e cancelamento de reservas.")
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
  SwaggerModule.setup("api", app, document);
  await app.listen(port);
}

void bootstrap();
