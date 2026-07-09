import type { Gym } from "@/generated/prisma/client";
import type { GymsRepository } from "@/repositories/gyms-repository";

interface CreateGymUseCaseInterface {
    title: string
    description: string | null
    phone: string | null
    latitude: number
    longitude: number
}

interface CreateGymUseCaseResponse {
    gym: Gym
}

export class CreateGymUseCase {
    constructor(private gymRepository: GymsRepository) {}

    async execute({ title, description, latitude, longitude, phone }: CreateGymUseCaseInterface): Promise<CreateGymUseCaseResponse> {


        const gym = await this.gymRepository.create({
            title, 
            description, 
            latitude, 
            longitude, 
            phone
        })

        return {
            gym
        }
    }
}