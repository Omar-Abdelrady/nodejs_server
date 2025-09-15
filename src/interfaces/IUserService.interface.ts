import User from "@models/user";
import { IService } from "@/interfaces/base/IService.interface";
export interface IUserService extends IService<User> {
  findByEmail(email: string): Promise<User | null>;
  changePassword(userId: number, newPassword: string): Promise<void>;
  delete(id: number): Promise<boolean>;
  update(id: number, data: any): Promise<User | null>;
}
