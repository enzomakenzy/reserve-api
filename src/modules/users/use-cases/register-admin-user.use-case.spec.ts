import { FakeHasher } from "@test/cryptography/fake-hasher";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { RegisterAdminUserUseCase } from "./register-admin-user.use-case";
import { makeUser } from "@test/factories/make-user";
import { UserEmailAlreadyExistsError } from "./errors/user-email-already-exists.error";

let usersRepository: InMemoryUsersRepository;
let hashGenerator: FakeHasher;
let sut: RegisterAdminUserUseCase;

describe("Register Admin User Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    hashGenerator = new FakeHasher();

    sut = new RegisterAdminUserUseCase(usersRepository, hashGenerator);
  });

  it("should be able to register an admin user", async () => {
    const { user } = await sut.execute({
      name: "Frodo Baggins",
      email: "frodo@email.com",
      password: "@Frodo2012!"
    });

    expect(user.id).toEqual(expect.any(String));
    expect(user.name).toBe("Frodo Baggins");
    expect(usersRepository.items[0]).toEqual(user);
  });

  it("should be able to hash user password", async () => {
    const { user } = await sut.execute({
      name: "Frodo Baggins",
      email: "frodo@email.com",
      password: "@Frodo2012!"
    });

    expect(user.password).toEqual("@Frodo2012!-hashed");
    expect(usersRepository.items[0].password).toEqual("@Frodo2012!-hashed");
  });

  it("should not be able to register an user with same email", async () => {
    const userWithSameEmail = makeUser();
    await usersRepository.create(userWithSameEmail);

    await expect(
      sut.execute({
        name: "Frodo Baggins",
        email: userWithSameEmail.email,
        password: "@Frodo2012!"  
      })
    ).rejects.toBeInstanceOf(UserEmailAlreadyExistsError);
  });
});
