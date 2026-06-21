import { AppModule } from "@/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { DatabaseFactoryModule } from "@test/factories/database-factory.module";
import { ReservationFactory } from "@test/factories/make-reservation";
import { ResourceFactory } from "@test/factories/make-resource";
import { UserFactory } from "@test/factories/make-user";
import request from "supertest";

describe("Cancel Reservation (E2E)", async () => {
  let app: INestApplication;
  let userFactory: UserFactory;
  let resourceFactory: ResourceFactory;
  let reservationFactory: ReservationFactory;
  let prisma: PrismaService;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseFactoryModule]
    }).compile();
  
    app = moduleRef.createNestApplication();
    
    userFactory = moduleRef.get(UserFactory);
    resourceFactory = moduleRef.get(ResourceFactory);
    reservationFactory = moduleRef.get(ReservationFactory);
    prisma = moduleRef.get(PrismaService);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  test("[PATCH] /reservations/cancel", async () => {
    const user = await userFactory.makePrismaUser({
      role: "COMMON"
    });
    
    const accessToken = jwt.sign({
      sub: user.id,
      role: user.role
    });
    
    const resource = await resourceFactory.makePrismaResource(); 

    const reservation = await reservationFactory.makePrismaReservation({
      resourceId: resource.id,
      userId: user.id
    });

    const result = await request(app.getHttpServer())
      .patch("/reservations/cancel")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        reservationId: reservation.id,
        userId: user.id
      });

    expect(result.statusCode).toEqual(204);

    const canceledReservation = await prisma.reservation.findFirst();

    expect(canceledReservation).toBeTruthy();

    if (canceledReservation) {
      expect(reservation.id).toEqual(canceledReservation.id);
      expect(canceledReservation.status).toEqual("CANCELED");
    }
  });
});
