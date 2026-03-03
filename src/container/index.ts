import { container } from "tsyringe";
import { UserService } from "@/services";
import { UserController } from "@/controllers";
import { UserRepository } from "@/DB/repositories";
import { TOKENS } from "@/container/tokens";
import { IUserService } from "@/interfaces/IUserService.interface";
import { IUserRepository } from "@/interfaces/IUserRepository.interface";

container.registerSingleton<IUserRepository>(TOKENS.UserRepository, UserRepository);
container.registerSingleton<IUserService>(TOKENS.UserService, UserService);
container.registerSingleton(UserController, UserController);
