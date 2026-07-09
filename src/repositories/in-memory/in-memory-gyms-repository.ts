import { Prisma, type Gym } from "@/generated/prisma/client";
import type { GymsRepository } from "../gyms-repository"; 
import { randomUUID } from "crypto";

export class InMemoryGymRepository implements GymsRepository {
  public items: Gym[] = [];

  async findById(id: string): Promise<Gym | null> {
    const Gym = this.items.find(item => item.id === id);

    if (!Gym) {
      return null;
    }

    return Gym;
  }

  async create(data: Prisma.GymCreateInput): Promise<Gym> {
    const Gym: Gym = {
      id: data.id ?? randomUUID(),
      title: data.title,
      description: data.description ?? null,
      phone: data.phone ?? null,
      latitude: new Prisma.Decimal(data.latitude.toString()),
      longitude: new Prisma.Decimal(data.longitude.toString())
    };

    this.items.push(Gym);

    return Gym;
  }
}