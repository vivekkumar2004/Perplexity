import express from "express"
import { registerValidator } from "../validators/authValidator.js";
import { register } from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/register",registerValidator,register )

export default authRouter;