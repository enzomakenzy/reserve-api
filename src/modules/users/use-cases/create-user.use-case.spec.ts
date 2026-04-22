import { CreateUserUseCase } from './create-user.use-case'
import { InMemoryUsersRepository } from 'test/repositories/in-memory-users.repository'
import { FakeHasher } from 'test/cryptography/fake-hasher'
import { beforeEach, describe, expect, it } from 'vitest'
import { UserEmailAlreadyExistsError } from './errors/user-email-already-exists.error'

let inMemoryUsersRepository: InMemoryUsersRepository
let fakeHasher: FakeHasher
let sut: CreateUserUseCase

describe('Create User Use Case', () => {
  beforeEach(() => {
    inMemoryUsersRepository = new InMemoryUsersRepository()
    fakeHasher = new FakeHasher()
    sut = new CreateUserUseCase(inMemoryUsersRepository, fakeHasher)
  })

  it('should be able to create a new user', async () => {
    const { user } = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password123',
      role: 'COMMON',
    })

    expect(user.id).toStrictEqual(expect.any(String))
    expect(user.name).toBe('John Doe')
    expect(inMemoryUsersRepository.items[0].name).toBe('John Doe')
  })

  it('should hash user password upon creation', async () => {
    const { user } = await sut.execute({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password123',
      role: 'COMMON',
    })

    expect(user.password).toBe('password123-hashed')
    expect(inMemoryUsersRepository.items[0].password).toBe('password123-hashed')
  })

  it('should not be able to create user with same email twice', async () => {
    const email = 'johndoe@example.com'

    await sut.execute({
      name: 'John Doe',
      email,
      password: 'password123',
      role: 'COMMON',
    })

    await expect(() =>
      sut.execute({
        name: 'John Doe',
        email,
        password: 'password123',
        role: 'COMMON',
      }),
    ).rejects.toBeInstanceOf(UserEmailAlreadyExistsError)
  })
})
