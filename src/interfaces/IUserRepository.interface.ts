import User from "@models/user";
import { IRepository } from "@/interfaces/base/IRepository.interface";
import { CreateUserInput, UpdateUserInput } from "@/interfaces/IUserService.interface";

export interface IUserRepository extends IRepository<User, CreateUserInput, UpdateUserInput> {
  findByEmail(email: string): Promise<User | null>;
}
