import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Create Resource (E2E)", () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let prisma: PrismaService;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();
    userFactory = moduleRef.get(UserFactory);
    jwt = moduleRef.get(JwtService);
    prisma = moduleRef.get(PrismaService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[POST] /resources", async () => {
    const user = await userFactory.makePrismaUser({
      role: "ADMIN"
    });

    const accessToken = jwt.sign({
      sub: user.id,
      role: user.role
    });

    const result = await request(app.getHttpServer())
      .post("/resources")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        name: "Projetor Epson PowerLite X1",
        type: "EQUIPMENT",
        isActive: true
      });

    expect(result.statusCode).toEqual(201);

    const resource = await prisma.resource.findFirst({
      where: {
        name: "Projetor Epson PowerLite X1"
      }
    });

    expect(resource).toBeTruthy();

    if (resource) {
      expect(resource.name).toEqual("Projetor Epson PowerLite X1");
      expect(resource.type).toEqual("EQUIPMENT");
      expect(resource.isActive).toEqual(true);
    }
  });
});
