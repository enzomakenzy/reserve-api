import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Get Own Profile (E2E)", () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let jwt: JwtService;
  
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();
    
    app = moduleRef.createNestApplication();
    userFactory = moduleRef.get(UserFactory);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[GET] /users/me", async () => {
    const user = await userFactory.makePrismaUser();

    const accessToken = jwt.sign({
      sub: user.id,
      role: user.role
    });

    const result = await request(app.getHttpServer())
      .get(`/users/me/${user.id}`)
      .set("Authorization", `Bearer ${accessToken}`);

    expect(result.statusCode).toEqual(200);

    expect(result.body).toEqual(expect.objectContaining({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }));
  });
});
