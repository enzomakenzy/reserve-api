import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { UserFactory } from "@test/factories/make-user";
import { ResourceFactory } from "@test/factories/make-resource";
import request from "supertest";

describe("Toggle Resource (E2E)", () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let resourceFactory: ResourceFactory;
  let prisma: PrismaService;  
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();

    userFactory = moduleRef.get(UserFactory);
    resourceFactory = moduleRef.get(ResourceFactory);
    prisma = moduleRef.get(PrismaService);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[PATCH] /resources/toggle/:id", async () => {
    const user = await userFactory.makePrismaUser();
    
    const accessToken = jwt.sign({
      sub: user.id,
      role: "ADMIN"
    });

    const resource = await resourceFactory.makePrismaResource();

    const response = await request(app.getHttpServer())
      .patch(`/resources/toggle/${resource.id}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send();

    expect(response.statusCode).toBe(204);

    const resourceOnDatabase = await prisma.resource.findUnique({
      where: { id: resource.id }
    });

    expect(resourceOnDatabase?.isActive).toBe(false);
  });
});
