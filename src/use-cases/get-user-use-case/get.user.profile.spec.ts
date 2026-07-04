import { expect, describe, it, beforeEach } from "vitest";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository";
import { hash } from "bcryptjs";
import { GetUserProfileUseCase } from "./get.user.profile.usecase";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

let usersRepository: InMemoryUsersRepository
let sut: GetUserProfileUseCase

describe("Register use case", () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository
        sut = new GetUserProfileUseCase(usersRepository)
    })

    it("should be able to get user profile", async () => {
        const createdUser = await usersRepository.create({
            name: "Jogn Doe",
            email: "jogndoe@gmail.com",
            passwordHash: await hash('123456', 12)
        })

        const { user } = await sut.execute({
            userId: createdUser.id
        })

        expect(user.name).toEqual("Jogn Doe")
    })

    it("should not be able to get user profile with wrong id", async () => {
        await expect(() => 
            sut.execute({
                userId: 'non-existing-id'
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})