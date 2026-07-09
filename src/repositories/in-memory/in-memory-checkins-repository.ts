import type { Prisma, CheckIn } from "@/generated/prisma/client";
import type { CheckInsRepository } from "../checkins-repository";
import { randomUUID } from "node:crypto";
import dayjs from "dayjs";

export class InMemoryCheckInsRepository implements CheckInsRepository {
  public items: CheckIn[] = [];

  async findByUserIdOnDate(userId: string, date: Date) {
    const startOfTheDay = dayjs(date).startOf('date')
    const endOfTheDay = dayjs(date).endOf('date')

    const checkInOnSameDate = this.items.find(
      (checkIn) => {
        const checkIndDate = dayjs(checkIn.createdAt)

        const isOneSameDate = checkIndDate.isAfter(startOfTheDay) && checkIndDate.isBefore(endOfTheDay)

        return checkIn.userId == userId && isOneSameDate
      }
    )

    if (!checkInOnSameDate) {
      return null
    }

    return checkInOnSameDate
  }

  async create(data: Prisma.CheckInUncheckedCreateInput): Promise<CheckIn> {
    const checkIn = {
        id: randomUUID(),
        userId: data.userId,
        gymId: data.gymId,
        validatedAt: data.validatedAt ? new Date(data.validatedAt) : null,
        createdAt: new Date(),
    };

    this.items.push(checkIn);

    return checkIn;
  }

  async findManyByUserId(userId: string, page: number) {
    return this.items
      .filter(item => item.userId == userId)
      .slice((page - 1) * 20, page * 20)
  }
}