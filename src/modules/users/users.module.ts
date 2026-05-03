import { Module } from "@nestjs/common";
import { RegisterCommonUserController } from "./controllers/register-common-user.controller";
import { RegisterCommonUserUseCase } from "./use-cases/register-common-user.use-case";
import { UsersRepository } from "./repositories/users.repository";
import { PrismaUsersRepository } from "./database/prisma/repositories/prisma-users.repository";
import { AuthenticateController } from "./controllers/authenticate.controller";
import { AuthenticateUseCase } from "./use-cases/authenticate.use-case";

@Module({
  imports: [],
  controllers: [
    RegisterCommonUserController,
    AuthenticateController
  ],
  providers: [
    RegisterCommonUserUseCase,
    AuthenticateUseCase,

    { provide: UsersRepository, useClass: PrismaUsersRepository }
  ]
})
export class UsersModule {}
