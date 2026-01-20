import express from "express";
import { login, nikal, register } from "../controllers/userController.js";
import authUser from "../middleware/auth.js";

const registerRoute = express.Router();

registerRoute.post("/register", register);
registerRoute.post("/login", login);
registerRoute.get("/nikal", authUser, nikal)

export default registerRoute;