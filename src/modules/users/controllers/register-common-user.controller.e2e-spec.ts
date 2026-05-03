import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";

describe("Register Common User (E2E)", async () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();
  
    app = moduleRef.createNestApplication();
    prisma = moduleRef.get(PrismaService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[POST] /users/common", async () => {
    const response = await request(app.getHttpServer())
      .post("/users/common")
      .send({
        name: "John Doe",
        email: "john@email.com",
        password: "JohnDoe123!",
      });

    expect(response.statusCode).toBe(201);

    const user = await prisma.user.findFirst();

    expect(user).toBeDefined();
    expect(user?.name).toBe("John Doe");
    expect(user?.email).toBe("john@email.com");
  });
});
