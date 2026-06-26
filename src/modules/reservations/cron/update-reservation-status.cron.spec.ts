/* eslint-disable @typescript-eslint/unbound-method */
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { UpdateReservationStatusCron } from "./update-reservation-status-cron.service";
import { Test } from "@nestjs/testing";

describe("Update Reservation Status Cron", () =>  {
  let cron: UpdateReservationStatusCron;
  let prisma: PrismaService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UpdateReservationStatusCron,
        {
          provide: PrismaService,
          useValue: {
            reservation: {
              updateMany: vi.fn().mockResolvedValue({ count: 0 })
            }
          }
        }
      ]
    }).compile();

    cron = moduleRef.get(UpdateReservationStatusCron);
    prisma = moduleRef.get(PrismaService);
  });

  it("should be able to activate pending reservations whose start date has passed", async () => {
    await cron.handle();

    expect(prisma.reservation.updateMany).toHaveBeenCalledWith({
      where: {
        status: "PENDING",
        startDate: { lte: expect.any(Date) },
      },
      data: {
        status: "ACTIVE",
      },
    });
  });

  it("should complete active reservations whose end date has passed", async () => {
    await cron.handle();
    
    expect(prisma.reservation.updateMany).toHaveBeenCalledWith({
      where: {
        status: "ACTIVE",
        endDate: { lte: expect.any(Date) },
      },
      data: {
        status: "COMPLETED",
      },
    });
  });
});
