import type { UsersRepositoryType } from "@/repositories/users-repository";
import type { User } from "@/generated/prisma/client";
import { ResourceNotFoundError } from "../errors/resource-not-found-error";

interface GetUserProfileUseCaseInterface {
    userId: string;
}

interface GetUserProfileUseCaseResponse {
    user: User
}

export class GetUserProfileUseCase {
    constructor(
        private usersRepository: UsersRepositoryType
    ){}

    async execute({ userId }: GetUserProfileUseCaseInterface): Promise<GetUserProfileUseCaseResponse> {
        const user = await this.usersRepository.findById(userId);

        if (!user) {
            throw new ResourceNotFoundError();
        }

        return {
            user
        }
    }
}