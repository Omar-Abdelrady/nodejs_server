import { injectable } from "tsyringe";
import User from "../DB/models/user";
import { IUserService } from "@/interfaces/IUserService.interface";

@injectable()
export class UserService implements IUserService {
  findByEmail(email: string): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  changePassword(userId: number, newPassword: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
  findById(id: string): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  findAll(): Promise<User[]> {
    throw new Error("Method not implemented.");
  }

  public getById = async (id: number) => {
    return User.findByPk(id);
  };

  public create = async (data: any) => {
    return User.create(data);
  };

  public update = async (id: number, data: any) => {
    const user = await User.findByPk(id);
    if (user) {
      return user.update(data);
    }
    return null;
  };

  public delete = async (id: number) => {
    const user = await User.findByPk(id);
    if (user) {
      await user.destroy();
      return true;
    }
    return false;
  };
}
