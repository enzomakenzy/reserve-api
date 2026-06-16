import { Module } from "@nestjs/common";
import { RegisterCommonUserController } from "./controllers/register-common-user.controller";
import { RegisterCommonUserUseCase } from "./use-cases/register-common-user.use-case";
import { UsersRepository } from "./repositories/users.repository";
import { PrismaUsersRepository } from "./database/prisma/repositories/prisma-users.repository";
import { AuthenticateController } from "./controllers/authenticate.controller";
import { AuthenticateUseCase } from "./use-cases/authenticate.use-case";
import { RegisterAdminUserController } from "./controllers/register-admin-user.controller";
import { RegisterAdminUserUseCase } from "./use-cases/register-admin-user.use-case";
import { GetOwnProfileController } from "./controllers/get-own-profile.controller";
import { GetOwnProfileUseCase } from "./use-cases/get-own-profile.use-case";

@Module({
  imports: [],
  controllers: [
    RegisterCommonUserController,
    AuthenticateController,
    RegisterAdminUserController,
    GetOwnProfileController
  ],
  providers: [
    RegisterCommonUserUseCase,
    AuthenticateUseCase,
    RegisterAdminUserUseCase,
    GetOwnProfileUseCase,

    { provide: UsersRepository, useClass: PrismaUsersRepository }
  ],
  exports: [
    UsersRepository
  ]
})
export class UsersModule {}
