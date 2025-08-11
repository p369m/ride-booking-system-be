import { Router } from "express";
import { userController } from "../../controllers/index.controller.js";

const userRoutes= Router()

userRoutes.post("/",userController.createUser)

export {
    userRoutes
}