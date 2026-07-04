import type { Prisma, User } from "@/generated/prisma/client";

export interface UsersRepositoryType {
    findById(id: string): Promise<User | null>
    findByEmail(email: string): Promise<User | null>
    create(data: Prisma.UserCreateInput): Promise<User>
}