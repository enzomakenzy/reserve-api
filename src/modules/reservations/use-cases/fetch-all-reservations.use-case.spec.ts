import { InMemoryReservationRespository } from "@test/repositories/in-memory-reservation.repository";
import { FetchAllReservationUseCase } from "./fetch-all-reservations.use-case";
import { makeReservation } from "@test/factories/make-reservation";

let reservationsRepository: InMemoryReservationRespository;
let sut: FetchAllReservationUseCase;

describe("Fetch All Reservations Use Case", () => {
  beforeEach(() => {
    reservationsRepository = new InMemoryReservationRespository;
    sut = new FetchAllReservationUseCase(reservationsRepository);
  });

  it("should be able to fetch reservations", async () => {
    const reservation1 = await reservationsRepository.create(makeReservation());
    const reservation2 = await reservationsRepository.create(makeReservation());
    const reservation3 = await reservationsRepository.create(makeReservation());

    const result = await sut.execute();

    expect(result.meta).toBeTruthy();
    expect(result.reservations).toBeTruthy();

    expect(result.meta.page).toEqual(1);
    expect(result.meta.perPage).toEqual(20);
    expect(result.meta.total).toEqual(3);
    expect(result.meta.totalPages).toEqual(1);

    expect(result.reservations[0].status).toEqual("PENDING");
    expect(result.reservations[1].status).toEqual("PENDING");
    expect(result.reservations[2].status).toEqual("PENDING");

    expect(result.reservations).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: reservation1.id }),
      expect.objectContaining({ id: reservation2.id }),
      expect.objectContaining({ id: reservation3.id })
    ]));
  });

  it("should be able to fetch reservations filtered by status", async () => {
    await reservationsRepository.create(makeReservation({ status: "COMPLETED" }));
    await reservationsRepository.create(makeReservation());
    await reservationsRepository.create(makeReservation());

    const result = await sut.execute({
      status: "COMPLETED"
    });

    expect(result.meta.total).toEqual(1);
    expect(result.reservations).toHaveLength(1);
  });

  it("should be able to fetch reservations with pagination", async () => {
    for (let i = 1; i <= 22; i++) {
      await reservationsRepository.create(makeReservation());
    }

    const result = await sut.execute({
      page: 2
    });

    expect(result.meta.page).toEqual(2);
    expect(result.meta.total).toEqual(22);
    expect(result.meta.totalPages).toEqual(2);

    expect(result.reservations).toHaveLength(2);
  });
});
