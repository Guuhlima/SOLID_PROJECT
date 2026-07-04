import type { UsersRepositoryType } from "@/repositories/users-repository";
import { hash } from "bcryptjs"
import { UserAlreadyExistsError } from "../errors/user-already-exists-error";
import type { User } from "@/generated/prisma/client";

interface registerUseCaseInterface {
    name: string;
    email: string;
    password: string;
}

interface RegisterUseCaseResponse {
    user: User
}

export class RegisterUseCase {
    constructor(private usersRepository: UsersRepositoryType) {}

    async execute({ name, email, password }: registerUseCaseInterface): Promise<RegisterUseCaseResponse> {
        const passwordHash = await hash(password, 12)

        const userWithSameEmail = await this.usersRepository.findByEmail(email)

        if (userWithSameEmail) {
            throw new UserAlreadyExistsError()
        }

        const user = await this.usersRepository.create({
            name,
            email,
            passwordHash
        })

        return {
            user
        }
    }
}