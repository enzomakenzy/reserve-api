import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Reservation } from "@/modules/reservations/entities/reservation";
import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeReservation(override: Partial<Reservation> = {}): Reservation {
  const defaultStartDate = new Date();
  defaultStartDate.setDate(defaultStartDate.getDate() + 1);

  const defaultEndDate = new Date(defaultStartDate);
  defaultEndDate.setHours(defaultEndDate.getHours() + 2);
   
  const reservation = Reservation.create({
    id: faker.string.uuid(),
    status: "PENDING",
    startDate: defaultStartDate,
    endDate: defaultEndDate,
    resourceId: faker.string.uuid(),
    userId: faker.string.uuid(),
    createdAt: new Date(),
    ...override
  });

  return reservation;
}

@Injectable()
export class ReservationFactory {
  constructor(private prisma: PrismaService) {}

  async makePrismaReservation(data: Partial<Reservation> = {}) {
    const reservation = makeReservation(data);

    await this.prisma.reservation.create({
      data: reservation
    });

    return reservation;
  }
}
