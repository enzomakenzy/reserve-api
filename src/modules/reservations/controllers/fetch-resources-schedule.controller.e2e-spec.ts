import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ReservationFactory } from "@test/factories/make-reservation";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Fetch Resources Schedule (E2E)", () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let resourceFactory: ResourceFactory;
  let reservationFactory: ReservationFactory;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();

    app = moduleRef.createNestApplication();

    userFactory = moduleRef.get(UserFactory);
    resourceFactory = moduleRef.get(ResourceFactory);
    reservationFactory = moduleRef.get(ReservationFactory);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[GET] /resources/:id/schedule", async () => {
    const user = await userFactory.makePrismaUser({ role: "COMMON" });

    const resource = await resourceFactory.makePrismaResource({ name: "Notebook Dell" });

    await reservationFactory.makePrismaReservation({
      userId: user.id,
      resourceId: resource.id,
      status: "PENDING",
      startDate: new Date("2026-10-25T10:00:00Z"),
      endDate: new Date("2026-10-25T12:00:00Z"),
    });

    await reservationFactory.makePrismaReservation({
      userId: user.id,
      resourceId: resource.id,
      status: "ACTIVE",
      startDate: new Date("2026-10-25T14:00:00Z"),
      endDate: new Date("2026-10-25T16:00:00Z"),
    });

    const accessToken = jwt.sign({
      sub: user.id,
      role: "COMMON"
    });

    const result = await request(app.getHttpServer())
      .get(`/resources/${resource.id}/schedule`)
      .query({ date: "2026-10-25T15:00:00Z" })
      .set("Authorization", `Bearer ${accessToken}`);

    expect(result.statusCode).toEqual(200);

    expect(result.body).toHaveLength(2);
    expect(result.body).toEqual(expect.arrayContaining([
      expect.objectContaining({ 
        start: "2026-10-25T10:00:00.000Z", 
        end: "2026-10-25T12:00:00.000Z" 
      }),
      expect.objectContaining({ 
        start: "2026-10-25T14:00:00.000Z", 
        end: "2026-10-25T16:00:00.000Z" 
      })
    ]));
  });
});
