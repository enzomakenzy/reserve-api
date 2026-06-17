import { InMemoryReservationRespository } from "@test/repositories/in-memory-reservation.repository";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { FetchUserReservationsUseCase } from "./fetch-user-reservations.use-case";
import { makeUser } from "@test/factories/make-user";
import { makeReservation } from "@test/factories/make-reservation";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";

let usersRepository: InMemoryUsersRepository;
let reservationsRepository: InMemoryReservationRespository;
let sut: FetchUserReservationsUseCase;

describe("Fetch User Reservations Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    reservationsRepository = new InMemoryReservationRespository();

    sut = new FetchUserReservationsUseCase(reservationsRepository, usersRepository);
  });

  it("should be able to fetch reservations", async () => {
    const user1 = await usersRepository.create(makeUser());
    
    const reservation1 = await reservationsRepository.create(makeReservation({ userId: user1.id }));
    const reservation2 = await reservationsRepository.create(makeReservation({ userId: user1.id }));

    const user2 = await usersRepository.create(makeUser());

    await reservationsRepository.create(makeReservation({ userId: user2.id }));

    const result = await sut.execute({
      userId: user1.id
    });

    expect(result.meta).toBeTruthy();
    expect(result.reservations).toBeTruthy();

    expect(result.meta.page).toEqual(1);
    expect(result.meta.perPage).toEqual(20);
    expect(result.meta.total).toEqual(2);
    expect(result.meta.totalPages).toEqual(1);

    expect(result.reservations[0].status).toEqual("PENDING");

    expect(result.reservations[0].userId).toEqual(user1.id);

    expect(result.reservations).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: reservation1.id }),
      expect.objectContaining({ id: reservation2.id })
    ]));
  });

  it("should not be able to fetch reservations if user do not exists", async () => {
    await expect(
      sut.execute({
        userId: "invalid-id"
      })
    ).rejects.toBeInstanceOf(UserNotFoundError);
  });

  it("should be able to fetch reservations filtered by status", async () => {
    const user1 = await usersRepository.create(makeUser());

    const reservationCompleted = makeReservation({
      userId: user1.id,
      status: "COMPLETED"
    });

    reservationsRepository.items.push(reservationCompleted);

    await reservationsRepository.create(makeReservation({ userId: user1.id }));
    await reservationsRepository.create(makeReservation({ userId: user1.id }));

    const result = await sut.execute({
      userId: user1.id,
      status: "COMPLETED"
    });

    expect(result.meta.total).toEqual(1);
    expect(result.reservations).toHaveLength(1);
  });

  it("should be able to fetch reservations with pagination", async () => {
    const user = await usersRepository.create(makeUser());

    for (let i = 1; i <= 22; i++) {
      await reservationsRepository.create(makeReservation({ userId: user.id }));
    }

    const result = await sut.execute({
      userId: user.id,
      page: 2
    });

    expect(result.meta.page).toEqual(2);
    expect(result.meta.total).toEqual(22);
    expect(result.meta.totalPages).toEqual(2);

    expect(result.reservations).toHaveLength(2);
    expect(result.reservations[0].userId).toEqual(user.id);
    expect(result.reservations[1].userId).toEqual(user.id);
  });
});
