import { container } from "tsyringe";
import { UserService } from "@/services";
import { UserController } from "@/controllers";

container.register("UserService", {
  useClass: UserService,
});

container.register("UserController", {
  useClass: UserController,
});
