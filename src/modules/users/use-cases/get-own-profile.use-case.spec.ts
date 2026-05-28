import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { GetOwnProfileUseCase } from "./get-own-profile.use-case";
import { makeUser } from "@test/factories/make-user";
import { UserNotFoundError } from "./errors/user-not-found.error";

let usersRepository: InMemoryUsersRepository;
let sut: GetOwnProfileUseCase;

describe("Get Own Profile Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    sut = new GetOwnProfileUseCase(usersRepository);
  });

  it("should be able to get your own profile", async () => {
    const createdUser = await usersRepository.create(makeUser());

    const { user } = await sut.execute({
      userId: createdUser.id
    });

    expect(user.name).toEqual(createdUser.name);
    expect(user.email).toEqual(createdUser.email);
  });

  it("should not be able to get your own profile with invalid id", async () => {
    await expect(
      sut.execute({
        userId: "invalid-id"
      })
    ).rejects.toBeInstanceOf(UserNotFoundError);
  });
});
