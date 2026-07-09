import type { CheckIn } from "@/generated/prisma/client";
import type { CheckInsRepository } from "@/repositories/checkins-repository";

interface FetchUserCheckinUseCaseInterface {
    userId: string;
    page: number
}

interface FetchUserCheckinUseCaseResponse {
    checkIns: CheckIn[]
}

export class FetchUserCheckinUseCase {
    constructor(
       private checkInsRepository: CheckInsRepository,
    ){}

    async execute({ userId, page }: FetchUserCheckinUseCaseInterface): Promise<FetchUserCheckinUseCaseResponse> {
        const checkIns = await this.checkInsRepository.findManyByUserId(userId, page)

        return {
            checkIns
        }
    }
}