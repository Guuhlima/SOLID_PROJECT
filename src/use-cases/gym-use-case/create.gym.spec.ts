import { expect, describe, it, beforeEach } from "vitest";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { CreateGymUseCase } from "./create.gym.usecase";

let usersRepository: InMemoryGymRepository
let sut: CreateGymUseCase

describe("Create gym use case", () => {
    beforeEach(() => {
        usersRepository = new InMemoryGymRepository
        sut = new CreateGymUseCase(usersRepository)
    })

    it("should be able to create gym", async () => {
        const { gym } = await sut.execute({
            title: 'TypescreeptGym',
            description: 'TypescreeptGym',
            latitude: -23.5385609,
            longitude: -46.2203974,
            phone: '',
        })

        expect(gym.id).toEqual(expect.any(String))
    })
})