import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Register Admin User (E2E)", () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let userFactory: UserFactory;
  let jwt: JwtService;
  
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();
    prisma = moduleRef.get(PrismaService);
    userFactory = moduleRef.get(UserFactory);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[POST] /users/admin", async () => {
    const adminUser = await userFactory.makePrismaUser({ role: "ADMIN" });
    
    const accessToken = jwt.sign({
      sub: adminUser.id,
      role: adminUser.role
    });
    
    const response = await request(app.getHttpServer())
      .post("/users/admin")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        name: "John Doe Admin",
        email: "johnadmin@email.com",
        password: "JohnDoeAdmin!123@"
      });

    expect(response.statusCode).toBe(201);

    const registedUser = await prisma.user.findUnique({
      where: { email: "johnadmin@email.com" }
    });

    expect(registedUser).toBeDefined();
    expect(registedUser?.name).toBe("John Doe Admin");
    expect(registedUser?.email).toBe("johnadmin@email.com");
  });
});
