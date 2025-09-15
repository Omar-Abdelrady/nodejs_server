import { Request, Response } from "express";
import { injectable, inject } from "tsyringe";
import { UserService } from "@/services";

@injectable()
export class UserController {
  constructor(@inject(UserService) private userService: UserService) {}

  public getAll = async (_: Request, res: Response) => {
    const users = await this.userService.findAll();
    res.send(users);
  };

  public getById = async (req: Request, res: Response) => {
    const user = await this.userService.getById(Number(req.params.id));
    if (user) {
      res.send(user);
    } else {
      res.status(404).send({ message: "User not found" });
    }
  };

  public create = async (req: Request, res: Response) => {
    const user = await this.userService.create(req.body);
    res.status(201).send(user);
  };

  public update = async (req: Request, res: Response) => {
    const user = await this.userService.update(Number(req.params.id), req.body);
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
