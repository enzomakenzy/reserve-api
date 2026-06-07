import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Fetch Resources (E2E)", () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let resourceFactory: ResourceFactory;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();

    userFactory = moduleRef.get(UserFactory);
    resourceFactory = moduleRef.get(ResourceFactory);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[GET] /resources", async () => {
    const user = await userFactory.makePrismaUser();

    const accessToken = jwt.sign({
      sub: user.id,
      role: user.role
    });

    for (let i = 1; i <= 3; i++) {
      await resourceFactory.makePrismaResource({ name: `Resource ${i}` });
    }

    const result = await request(app.getHttpServer())
      .get("/resources")
      .set("Authorization", `Bearer ${accessToken}`);
    
    expect(result.statusCode).toEqual(200);
      
    expect(result.body).toHaveProperty("meta");
    expect(result.body).toHaveProperty("resources");

    expect(result.body.meta).toEqual(
      expect.objectContaining({
        page: 1,
        perPage: 20,
        total: 3,
        totalPages: 1
      })
    );

    expect(result.body.resources[0].name).toEqual("Resource 3");
  });
});
