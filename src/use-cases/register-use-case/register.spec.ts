import { expect, test, describe, it, beforeEach } from "vitest";
import { RegisterUseCase } from "../register-use-case/register.usecase";
import { compare } from "bcryptjs";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository";
import { UserAlreadyExistsError } from "../errors/user-already-exists-error";

let usersRepository: InMemoryUsersRepository
let sut: RegisterUseCase

describe("Register use case", () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository
        sut = new RegisterUseCase(usersRepository)
    })

    it("should be able to register", async () => {
        const { user } = await sut.execute({
            name: "Jogn Doe",
            email: "jogndoe@gmail.com",
            password: "123456"
        })

        expect(user.id).toEqual(expect.any(String))
    })

    it("should hash user password upon registration", async () => {
        const { user } = await sut.execute({
            name: "Jogn Doe",
            email: "jogndoe@gmail.com",
            password: "123456"
        })

        const isPasswordCorrectHashed = await compare(
            '123456',
            user.passwordHash
        )

        expect(isPasswordCorrectHashed).toBe(true)
    })

    it("should not be able to register with same email twice", async () => {
        const email = "jogndoe@gmail.com"
        
        await sut.execute({
            name: "Jogn Doe",
            email,
            password: "123456"
        })

        await expect(() => 
            sut.execute({
                name: "Jogn Doe",
                email,
                password: "123456"
            })
        ).rejects.toBeInstanceOf(UserAlreadyExistsError)
    })
})