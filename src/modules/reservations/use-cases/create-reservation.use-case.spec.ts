import { InMemoryReservationRespository } from "@test/repositories/in-memory-reservation.repository";
import { InMemoryResourcesRepository } from "@test/repositories/in-memory-resources.repository";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { makeResource } from "@test/factories/make-resource";
import { makeUser } from "@test/factories/make-user";
import { CreateReservationUseCase } from "./create-reservation.use-case";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ResourceNotFoundError } from "@/modules/resources/use-cases/errors/resource-not-found.error";
import { ResourceInactiveError } from "./errors/resource-inactive.error";
import { ResourceAlreadyUsedError } from "./errors/resource-already-used.error";
import { StartDateAfterCurrentDateError } from "./errors/start-date-after-current-date.error";
import { EndDateAfterStartDateError } from "./errors/end-date-before-start-date.error";

describe("Create Reservation Use Case", () => {
  let reservationRepository: InMemoryReservationRespository;
  let usersRepository: InMemoryUsersRepository;
  let resourcesRepository: InMemoryResourcesRepository;
  let sut: CreateReservationUseCase;

  beforeEach(() => {
    reservationRepository = new InMemoryReservationRespository();
    usersRepository = new InMemoryUsersRepository();
    resourcesRepository = new InMemoryResourcesRepository();

    sut = new CreateReservationUseCase(reservationRepository, usersRepository, resourcesRepository);

    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("should be able to create a new reservation", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await usersRepository.create(makeUser());
    const resource = await resourcesRepository.create(makeResource());

    const { reservation } = await sut.execute({
      startDate: new Date(2026, 1, 1, 10),
      endDate: new Date(2026, 1, 1, 12),
      userId: user.id,
      resourceId: resource.id
    });

    expect(reservationRepository.items).toHaveLength(1);
    expect(reservationRepository.items[0].startDate).toEqual(reservation.startDate);
    expect(reservationRepository.items[0].endDate).toEqual(reservation.endDate);
    expect(reservationRepository.items[0].userId).toEqual(reservation.userId);
    expect(reservationRepository.items[0].resourceId).toEqual(reservation.resourceId);
  });

  it("should not be able if user not exist", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const resource = await resourcesRepository.create(makeResource());

    await expect(
      sut.execute({
        startDate: new Date(2026, 1, 1, 10),
        endDate: new Date(2026, 1, 1, 12),
        userId: "invalid-id",
        resourceId: resource.id
      })
    ).rejects.toBeInstanceOf(UserNotFoundError);
  });

  it("should not be able if resource not exist", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await usersRepository.create(makeUser());

    await expect(
      sut.execute({
        startDate: new Date(2026, 1, 1, 10),
        endDate: new Date(2026, 1, 1, 12),
        userId: user.id,
        resourceId: "invalid-id"
      })
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  it("should not be able if the resource is inactive", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await usersRepository.create(makeUser());
    const resource = await resourcesRepository.create(makeResource({ isActive: false }));

    await expect(
      sut.execute({
        startDate: new Date(2026, 1, 1, 10),
        endDate: new Date(2026, 1, 1, 12),
        userId: user.id,
        resourceId: resource.id
      })
    ).rejects.toBeInstanceOf(ResourceInactiveError);
  });

  it("should not be able if resource is already being used", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user1 = await usersRepository.create(makeUser());
    const resource = await resourcesRepository.create(makeResource());

    await sut.execute({
      startDate: new Date(2026, 1, 1, 10),
      endDate: new Date(2026, 1, 1, 12),
      userId: user1.id,
      resourceId: resource.id
    });

    const user2 = await usersRepository.create(makeUser());

    await expect(
      sut.execute({
        startDate: new Date(2026, 1, 1, 11),
        endDate: new Date(2026, 1, 1, 13),
        userId: user2.id,
        resourceId: resource.id
      })
    ).rejects.toBeInstanceOf(ResourceAlreadyUsedError);
  });

  it("should not be able if the dates are in the past", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await usersRepository.create(makeUser());
    const resource = await resourcesRepository.create(makeResource());

    await expect(
      sut.execute({
        startDate: new Date(2025, 1, 1, 11),
        endDate: new Date(2025, 1, 1, 13),
        userId: user.id,
        resourceId: resource.id
      })
    ).rejects.toBeInstanceOf(StartDateAfterCurrentDateError);
  });

  it("should not be able if the start date is after end date", async () => {
    vi.setSystemTime(new Date(2026, 1, 1, 0));

    const user = await usersRepository.create(makeUser());
    const resource = await resourcesRepository.create(makeResource());

    await expect(
      sut.execute({
        startDate: new Date(2026, 1, 1, 15),
        endDate: new Date(2026, 1, 1, 12),
        userId: user.id,
        resourceId: resource.id
      })
    ).rejects.toBeInstanceOf(EndDateAfterStartDateError);
  });
});
