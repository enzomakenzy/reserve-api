import { AppModule } from "@/app.module";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ReservationFactory } from "@test/factories/make-reservation";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Fetch All Reservations (E2E)", () => {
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

  test("[GET] /reservations/all", async () => {
    const adminUser = await userFactory.makePrismaUser({ role: "ADMIN" });

    const user1 = await userFactory.makePrismaUser();
    const user2 = await userFactory.makePrismaUser();

    const resource1 = await resourceFactory.makePrismaResource({ name: "Notebook Dell" });
    const resource2 = await resourceFactory.makePrismaResource({ name: "Projetor 4K" });

    await reservationFactory.makePrismaReservation({
      userId: user1.id,
      resourceId: resource1.id,
      status: "PENDING"
    });

    const reservationCompleted = await reservationFactory.makePrismaReservation({
      userId: user2.id,
      resourceId: resource2.id,
      status: "COMPLETED"
    });

    const accessToken = jwt.sign({
      sub: adminUser.id,
      role: "ADMIN"
    });

    const resultAll = await request(app.getHttpServer())
      .get("/reservations/all")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(resultAll.statusCode).toEqual(200);
    expect(resultAll.body.meta.total).toEqual(2);
    expect(resultAll.body.reservations).toHaveLength(2);

    const resultFiltered = await request(app.getHttpServer())
      .get("/reservations/all")
      .set("Authorization", `Bearer ${accessToken}`)
      .query({
        status: "COMPLETED"
      });

    expect(resultFiltered.statusCode).toEqual(200);

    expect(resultFiltered.body.meta.page).toEqual(1);
    expect(resultFiltered.body.meta.perPage).toEqual(20);
    expect(resultFiltered.body.meta.total).toEqual(1);
    expect(resultFiltered.body.meta.totalPages).toEqual(1);

    expect(resultFiltered.body.reservations).toHaveLength(1);
    expect(resultFiltered.body.reservations[0].id).toEqual(reservationCompleted.id);
    expect(resultFiltered.body.reservations[0].userId).toEqual(reservationCompleted.userId);
  });

  test("[GET] /reservations/all - Forbidden for Common User", async () => {
    const commonUser = await userFactory.makePrismaUser({ role: "COMMON" });

    const accessToken = jwt.sign({
      sub: commonUser.id,
      role: "COMMON"
    });

    const result = await request(app.getHttpServer())
      .get("/reservations/all")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(result.statusCode).toEqual(403);
  });
});
