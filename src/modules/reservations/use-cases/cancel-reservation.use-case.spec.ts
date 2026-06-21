import { makeUser } from "@test/factories/make-user";
import { CancelReservationUseCase } from "./cancel-reservation.use-case";
import { InMemoryReservationRespository } from "@test/repositories/in-memory-reservation.repository";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { makeReservation } from "@test/factories/make-reservation";
import { UserNotFoundError } from "@/modules/users/use-cases/errors/user-not-found.error";
import { ReservationNotFoundError } from "./errors/reservation-not-found.error";
import { UnauthorizedReservationAccessError } from "./errors/unauthorized-reservation-access.error";

let reservationsRepository: InMemoryReservationRespository;
let usersRepository: InMemoryUsersRepository;
let sut: CancelReservationUseCase;

describe("Cancel Reservation Use Case", async () => {
  beforeEach(() => {
    reservationsRepository = new InMemoryReservationRespository();
    usersRepository = new InMemoryUsersRepository();

    sut = new CancelReservationUseCase(reservationsRepository, usersRepository);
  });

  it("should be able to cancel an reservation", async () => {
    const user = await usersRepository.create(makeUser());
    const reservation = await reservationsRepository.create(makeReservation({ userId: user.id }));

    expect(reservation.status).toEqual("PENDING");

    await sut.execute({
      reservationId: reservation.id,
      userId: user.id
    });

    expect(reservation.status).toEqual("CANCELED");
  });

  it("should not be able to cancel if the user not exists", async () => {
    const reservation = await reservationsRepository.create(makeReservation());

    await expect(
      sut.execute({
        reservationId: reservation.id,
        userId: "invalid-id"
      })
    ).rejects.toBeInstanceOf(UserNotFoundError);
  });

  it("should not be able to cancel if the reservation not exists", async () => {
    const user = await usersRepository.create(makeUser());
    
    await expect(
      sut.execute({
        reservationId: "invalid-id",
        userId: user.id
      })
    ).rejects.toBeInstanceOf(ReservationNotFoundError);
  });

  it("should not be able to cancel if the user is invalid", async () => {
    const user = await usersRepository.create(makeUser());
    const reservation = await reservationsRepository.create(makeReservation({ userId: user.id }));

    const invalidUser = await usersRepository.create(makeUser({
      role: "COMMON"
    }));

    await expect(
      sut.execute({
        userId: invalidUser.id,
        reservationId: reservation.id
      })
    ).rejects.toBeInstanceOf(UnauthorizedReservationAccessError);
  });
});
