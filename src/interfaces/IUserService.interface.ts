import User from "@models/user";
import { IService } from "@/interfaces/base/IService.interface";

export interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export type UpdateUserInput = Partial<CreateUserInput>;

export interface IUserService extends IService<User, CreateUserInput, UpdateUserInput> {
  findByEmail(email: string): Promise<User | null>;
  changePassword(userId: number, newPassword: string): Promise<void>;
}
