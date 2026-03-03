import { injectable } from "tsyringe";
import User from "@models/user";
import { IUserRepository } from "@/interfaces/IUserRepository.interface";
import { CreateUserInput, UpdateUserInput } from "@/interfaces/IUserService.interface";

@injectable()
export class UserRepository implements IUserRepository {
  public async findById(id: number): Promise<User | null> {
    return User.findByPk(id);
  }

  public async findAll(): Promise<User[]> {
    return User.findAll();
  }

  public async create(data: CreateUserInput): Promise<User> {
    return User.create(data as never);
  }

  public async update(id: number, data: UpdateUserInput): Promise<User | null> {
    const user = await User.findByPk(id);
    if (!user) {
      return null;
    }

    return user.update(data);
  }

  public async delete(id: number): Promise<boolean> {
    const user = await User.findByPk(id);
    if (!user) {
      return false;
    }

    await user.destroy();
    return true;
  }

  public async findByEmail(email: string): Promise<User | null> {
    return User.findOne({ where: { email } });
  }
}
