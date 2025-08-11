import { Router } from "express";
import { userRoutes } from "./user.route.v1.js";

const v1Routes= Router()

v1Routes.use("/user",userRoutes)

export {
    v1Routes
}