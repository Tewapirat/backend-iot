import { Routes } from "@/common/interfaces/routes.interface";
import { Router } from "express";
import Container from "typedi";
import { UserController } from "./user.controller";
import { ValidationMiddleware } from "@/common/middlewares/validation.middleware";
import { CreateUserDto } from "./dto/user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { DeleteUserDto } from "./dto/delete-user.dto";
import { AuthMiddleware } from "@/common/middlewares/auth.middleware";



export class UserRoute implements Routes {
  public path = '/user';
  public router = Router();

  private controller = Container.get(UserController);

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}`,AuthMiddleware, this.controller.get);
    this.router.get(`${this.path}/:id`, AuthMiddleware,this.controller.getById);
    this.router.post(`${this.path}`, ValidationMiddleware(CreateUserDto), this.controller.create);
    this.router.put(`${this.path}`,AuthMiddleware ,ValidationMiddleware(UpdateUserDto),this.controller.update);
    this.router.delete(`${this.path}`,AuthMiddleware,ValidationMiddleware(DeleteUserDto), this.controller.delete);
  }
}
