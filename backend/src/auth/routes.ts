import { Router } from "express";
import { checkLogin } from "./middleware";
import { registerController, loginController, meController } from "./controller";

export const authRouter = Router();
authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/me", checkLogin, meController);
