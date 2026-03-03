import { inject, injectable } from "tsyringe";
import User from "@models/user";
import {
  CreateUserInput,
  IUserService,
  UpdateUserInput,
} from "@/interfaces/IUserService.interface";
import { IUserRepository } from "@/interfaces/IUserRepository.interface";
import { TOKENS } from "@/container/tokens";
import { HttpError } from "@/utils/http-error";

@injectable()
export class UserService implements IUserService {
  constructor(
    @inject(TOKENS.UserRepository) private readonly userRepository: IUserRepository
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }
  async changePassword(userId: number, newPassword: string): Promise<void> {
    await this.userRepository.update(userId, { password: newPassword });
  }
  findById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  public create = async (data: CreateUserInput): Promise<User> => {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new HttpError(409, "A user with this email already exists");
    }

    return this.userRepository.create(data);
  };

  public update = async (id: number, data: UpdateUserInput): Promise<User | null> => {
    return this.userRepository.update(id, data);
  };

  public delete = async (id: number): Promise<boolean> => {
    return this.userRepository.delete(id);
  };
}
