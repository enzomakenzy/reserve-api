import { InMemoryReservationRespository } from "@test/repositories/in-memory-reservation.repository";
import { InMemoryResourcesRepository } from "@test/repositories/in-memory-resources.repository";
import { FetchResourcesScheduleUseCase } from "./fetch-resources-schedule.use-case";
import { makeResource } from "@test/factories/make-resource";
import { makeReservation } from "@test/factories/make-reservation";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";

import { vi } from "vitest";

let reservationsRepository: InMemoryReservationRespository;
let resourcesRepository: InMemoryResourcesRepository;
let sut: FetchResourcesScheduleUseCase;

describe("Fetch Resource Schedule Use Case", () => {
  beforeEach(() => {
    reservationsRepository = new InMemoryReservationRespository();
    resourcesRepository = new InMemoryResourcesRepository();
    sut = new FetchResourcesScheduleUseCase(reservationsRepository, resourcesRepository);
    
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-20T10:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("should be able to fetch the schedule of a resource for a specific date", async () => {
    const resource = await resourcesRepository.create(makeResource());

    const reservation1 = await reservationsRepository.create(makeReservation({
      resourceId: resource.id,
      startDate: new Date("2026-10-25T10:00:00Z"),
      endDate: new Date("2026-10-25T12:00:00Z"),
    }));

    const reservation2 = await reservationsRepository.create(makeReservation({
      resourceId: resource.id,
      startDate: new Date("2026-10-25T23:00:00Z"),
      endDate: new Date("2026-10-26T02:00:00Z"),
    }));

    await reservationsRepository.create(makeReservation({
      resourceId: resource.id,
      startDate: new Date("2026-10-26T14:00:00Z"),
      endDate: new Date("2026-10-26T16:00:00Z"),
    }));

    const otherResource = await resourcesRepository.create(makeResource());
    await reservationsRepository.create(makeReservation({
      resourceId: otherResource.id,
      startDate: new Date("2026-10-25T14:00:00Z"),
      endDate: new Date("2026-10-25T16:00:00Z"),
    }));

    const result = await sut.execute({
      resourceId: resource.id,
      date: new Date("2026-10-25T15:00:00Z") 
    });

    expect(result.reservations).toHaveLength(2);
    expect(result.reservations).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: reservation1.id }),
      expect.objectContaining({ id: reservation2.id })
    ]));
  });

  it("should not return canceled reservations", async () => {
    const resource = await resourcesRepository.create(makeResource());

    await reservationsRepository.create(makeReservation({
      resourceId: resource.id,
      status: "CANCELED",
      startDate: new Date("2026-10-25T10:00:00Z"),
      endDate: new Date("2026-10-25T12:00:00Z"),
    }));

    const result = await sut.execute({
      resourceId: resource.id,
      date: new Date("2026-10-25T15:00:00Z")
    });

    expect(result.reservations).toHaveLength(0);
  });

  it("should throw an error if the resource does not exist", async () => {
    await expect(sut.execute({
      resourceId: "non-existing-id",
      date: new Date("2026-10-25T15:00:00Z")
    })).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});
