import type { Gym } from "@/generated/prisma/client";
import type { GymsRepository } from "../gyms-repository"; 

export class InMemoryGymRepository implements GymsRepository {
  public items: Gym[] = [];

  async findById(id: string): Promise<Gym | null> {
    const Gym = this.items.find(item => item.id === id);

    if (!Gym) {
      return null;
    }

    return Gym;
  }
}