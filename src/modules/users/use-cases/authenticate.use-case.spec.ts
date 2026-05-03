import { FakeEncrypter } from "@test/cryptography/fake-encrypter";
import { FakeHasher } from "@test/cryptography/fake-hasher";
import { InMemoryUsersRepository } from "@test/repositories/in-memory-users.repository";
import { AuthenticateUseCase } from "./authenticate.use-case";
import { makeUser } from "@test/factories/make-user";
import { WrongCredentialsError } from "./errors/wrong-credentials.error";

let usersRepository: InMemoryUsersRepository;
let hasher: FakeHasher;
let encrypt: FakeEncrypter;
let sut: AuthenticateUseCase;

describe("Authenticate Use Case", () => {
  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository();
    hasher = new FakeHasher();
    encrypt = new FakeEncrypter();

    sut = new AuthenticateUseCase(usersRepository, hasher, encrypt);
  });

  it("should be able to authenticate an user", async () => {
    const user = makeUser({
      password: await hasher.hash("Reserve123!")
    });

    await usersRepository.create(user);

    const result = await sut.execute({
      email: user.email,
      password: "Reserve123!"
    });

    expect(result).toBeDefined();

    if (result) {
      expect(result.accessToken).toStrictEqual(expect.any(String));
      
      expect(result.user.name).toEqual(user.name);
      expect(result.user.email).toEqual(user.email);
      expect(result.user.role).toEqual(user.role);
    }
  });

  it("should not be to authenticate with invalid email", async () => {
    const user = makeUser({
      password: await hasher.hash("Reserve123!")
    });

    await usersRepository.create(user);

    await expect(sut.execute({
      email: "invalidemail@email.com",
      password: "Reserve123!"
    })).rejects.toBeInstanceOf(WrongCredentialsError);
  });

  it("should not be to authenticate with invalid password", async () => {
    const user = makeUser({
      password: await hasher.hash("Reserve123!")
    });

    await usersRepository.create(user);

    await expect(sut.execute({
      email: user.email,
      password: "invalid-password"
    })).rejects.toBeInstanceOf(WrongCredentialsError);
  });
});
