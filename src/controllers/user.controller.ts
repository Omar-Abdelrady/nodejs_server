import { Request, Response } from "express";
import { injectable, inject } from "tsyringe";
import {
  CreateUserInput,
  IUserService,
  UpdateUserInput,
} from "@/interfaces/IUserService.interface";
import { TOKENS } from "@/container/tokens";

@injectable()
export class UserController {
  constructor(@inject(TOKENS.UserService) private readonly userService: IUserService) {}

  public getAll = async (_: Request, res: Response) => {
    const users = await this.userService.findAll();
    res.send(users);
  };

  public getById = async (req: Request, res: Response) => {
    const user = await this.userService.findById(Number(req.params.id));
    if (user) {
      res.send(user);
    } else {
      res.status(404).send({ message: "User not found" });
    }
  };

  public create = async (req: Request, res: Response) => {
    const user = await this.userService.create(req.body as CreateUserInput);
    res.status(201).send(user);
  };

  public update = async (req: Request, res: Response) => {
    const user = await this.userService.update(Number(req.params.id), req.body as UpdateUserInput);
    if (user) {
      res.send(user);
    } else {
      res.status(404).send({ message: "User not found" });
    }
  };

  public delete = async (req: Request, res: Response) => {
    const success = await this.userService.delete(Number(req.params.id));
    if (success) {
      res.status(204).send();
    } else {
      res.status(404).send({ message: "User not found" });
    }
  };
}
