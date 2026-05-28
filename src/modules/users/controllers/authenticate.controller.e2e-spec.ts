import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { UserFactory } from "@test/factories/make-user";
import { hash } from "bcryptjs";
import request from "supertest";

describe("Authenticate (E2E)", () => {
  let app: INestApplication;
  let usersFactory: UserFactory;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();
    usersFactory = moduleRef.get(UserFactory);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[POST] /auth/login", async () => {
    const passwordHash = await hash("Gondor123!", 8);

    const user = await usersFactory.makePrismaUser({
      password: passwordHash
    });

    const result = await request(app.getHttpServer())
      .post("/auth/login")
      .send({
        email: user.email,
        password: "Gondor123!"
      });

    expect(result.statusCode).toEqual(200);
  });
});
