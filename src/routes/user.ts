import { Router } from "express";
import { container } from "tsyringe";
import { UserController } from "@/controllers";

const userRouter = Router();
const userController = container.resolve(UserController);

userRouter.get("/", userController.getAll);
userRouter.get("/:id", userController.getById);
userRouter.post("/", userController.create);
userRouter.put("/:id", userController.update);
userRouter.delete("/:id", userController.delete);

export default userRouter;
