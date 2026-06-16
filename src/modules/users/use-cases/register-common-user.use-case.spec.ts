import { RegisterCommonUserUseCase } from "./register-common-user.use-case";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { FakeHasher } from "@test/cryptography/fake-hasher";
import { beforeEach, describe, expect, it } from "vitest";
import { UserEmailAlreadyExistsError } from "./errors/user-email-already-exists.error";
import { makeUser } from "@test/factories/make-user";

let usersRepository: InMemoryUsersRepository;
let fakeHasher: FakeHasher;
let sut: RegisterCommonUserUseCase;

describe("Register Common User Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    fakeHasher = new FakeHasher();
    sut = new RegisterCommonUserUseCase(usersRepository, fakeHasher);
  });

  it("should be able to create a new user", async () => {
    const { user } = await sut.execute({
      name: "John Doe",
      email: "johndoe@example.com",
      password: "password123",
    });

    expect(user.id).toStrictEqual(expect.any(String));
    expect(user.name).toBe("John Doe");
    expect(usersRepository.items[0].name).toBe("John Doe");
  });

  it("should hash user password upon creation", async () => {
    const { user } = await sut.execute({
      name: "John Doe",
      email: "johndoe@example.com",
      password: "password123"
    });

    expect(user.password).toBe("password123-hashed");
    expect(usersRepository.items[0].password).toBe("password123-hashed");
  });

  it("should not be able to create user with same email twice", async () => {
    const userWithSameEmail = makeUser();
    await usersRepository.create(userWithSameEmail);

    await expect(
      sut.execute({
        name: "John Doe",
        email: userWithSameEmail.email,
        password: "password123"
      })
    ).rejects.toBeInstanceOf(UserEmailAlreadyExistsError);
  });
});
