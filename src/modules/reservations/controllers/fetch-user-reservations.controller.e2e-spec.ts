import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ReservationFactory } from "@test/factories/make-reservation";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Fetch User Reservations (E2E)", () => {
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

  test("[GET] /reservations/me", async () => {
    const user = await userFactory.makePrismaUser();

    const resource1 = await resourceFactory.makePrismaResource({ name: "Notebook Dell Latitude 5420" });
    const resource2 = await resourceFactory.makePrismaResource({ name: "Auditório Principal" });

    await reservationFactory.makePrismaReservation({
      userId: user.id,
      resourceId: resource1.id
    });

    const reservationCompleted = await reservationFactory.makePrismaReservation({
      userId: user.id,
      resourceId: resource2.id,
      status: "COMPLETED"
    });

    const accessToken = jwt.sign({
      sub: user.id,
      role: "ADMIN"
    });

    const result = await request(app.getHttpServer())
      .get("/reservations/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .query({
        userId: user.id,
        status: "COMPLETED"
      });

    expect(result.statusCode).toEqual(200);

    expect(result.body.meta.page).toEqual(1);
    expect(result.body.meta.perPage).toEqual(20);
    expect(result.body.meta.total).toEqual(1);
    expect(result.body.meta.totalPages).toEqual(1);

    expect(result.body.reservations[0].id).toEqual(reservationCompleted.id);
    expect(result.body.reservations[0].userId).toEqual(reservationCompleted.userId);
  });
});
