import { expect, describe, it, beforeEach, vi, afterEach } from "vitest";
import { CheckinUseCase } from "./checkin.usecase";
import { InMemoryCheckInsRepository } from "@/repositories/in-memory/in-memory-checkins-repository";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { Decimal } from "@prisma/client/runtime/client";

let checkInsRepository: InMemoryCheckInsRepository
let gymsRepository: InMemoryGymRepository
let sut: CheckinUseCase

describe("CheckIn use case", () => {
    beforeEach(() => {
        checkInsRepository = new InMemoryCheckInsRepository
        gymsRepository = new InMemoryGymRepository
        sut = new CheckinUseCase(checkInsRepository, gymsRepository)

        gymsRepository.items.push({
            id: 'gym-01',
            title: 'TypescreeptGym',
            description: 'TypescreeptGym',
            latitude: new Decimal(0),
            longitude: new Decimal(0),
            phone: '',
        })

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it("should be able to check in", async () => {
        const { checkIn } = await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: 0,
            userLongitude: 0
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })

    it("should not be able to check in twice in the same day", async () => {
        vi.setSystemTime(new Date(2026, 5, 20, 8, 0, 0))

        await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: 0,
            userLongitude: 0
        })

        await expect(() => 
            sut.execute({
                gymId: 'gym-01',
                userId: 'user-01',
                userLatitude: 0,
                userLongitude: 0
            }),
        ).rejects.toBeInstanceOf(Error)
    })

    it("should be able to check in twice but in different days", async () => {
        vi.setSystemTime(new Date(2026, 5, 20, 8, 0, 0))

        await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: 0,
            userLongitude: 0
        })

        vi.setSystemTime(new Date(2026, 5, 21, 8, 0, 0))

        const {checkIn} = await 
            sut.execute({
                gymId: 'gym-01',
                userId: 'user-01',
                userLatitude: 0,
                userLongitude: 0
            })

        expect(checkIn.id).toEqual(expect.any(String))
    })

    it("should not be able to check in on distant gym", async () => {
        gymsRepository.items.push({
            id: 'gym-02',
            title: 'TypescreeptGym',
            description: 'TypescreeptGym',
            latitude: new Decimal(-23.5385609),
            longitude: new Decimal(-46.2203974),
            phone: '',
        })

        await expect(() => 
            sut.execute({
                gymId: 'gym-01',
                userId: 'user-01',
                userLatitude: -23.5773723,
                userLongitude: -46.1317932,
            }),
        ).rejects.toBeInstanceOf(Error)
    })
})