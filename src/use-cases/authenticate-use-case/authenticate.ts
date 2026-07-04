import type { UsersRepositoryType } from "@/repositories/users-repository";
import { InvalidCredentialsError } from "../errors/invalid-credentials-error";
import { compare } from "bcryptjs";
import type { User } from "@/generated/prisma/client";

interface AuthenticateUseCaseInterface {
    email: string;
    password: string;
}

interface AuthenticateUseCaseResponse {
    user: User
}

export class AuthenticateUseCase {
    constructor(
        private usersRepository: UsersRepositoryType
    ){}

    async execute({ email, password }: AuthenticateUseCaseInterface): Promise<AuthenticateUseCaseResponse> {
        const user = await this.usersRepository.findByEmail(email);

        if (!user) {
            throw new InvalidCredentialsError();
        }

        const doesPasswordMatches = await compare(password, user.passwordHash);

        if (!doesPasswordMatches) {
            throw new InvalidCredentialsError();
        }

        return {
            user
        }
    }
}