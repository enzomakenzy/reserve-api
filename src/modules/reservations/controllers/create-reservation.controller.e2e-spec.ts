import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Create Reservation (E2E)", () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let userFactory: UserFactory;
  let resourceFactory: ResourceFactory;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();

    prisma = moduleRef.get(PrismaService);
    userFactory = moduleRef.get(UserFactory);
    resourceFactory = moduleRef.get(ResourceFactory);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[POST] /reservations", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await userFactory.makePrismaUser();
    
    const accessToken = jwt.sign({
      sub: user.id,
      role: user.role
    });
    
    const resource = await resourceFactory.makePrismaResource(); 

    const result = await request(app.getHttpServer())
      .post("/reservations")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        startDate: new Date(2026, 1, 1, 10),
        endDate: new Date(2026, 1, 1, 13),
        userId: user.id,
        resourceId: resource.id
      });

    expect(result.statusCode).toEqual(201);

    const reservation = await prisma.reservation.findFirst();

    expect(reservation?.startDate).toEqual(new Date(2026, 1, 1, 10));
    expect(reservation?.endDate).toEqual(new Date(2026, 1, 1, 13));
    expect(reservation?.userId).toEqual(user.id);
    expect(reservation?.resourceId).toEqual(resource.id);
  });
});
