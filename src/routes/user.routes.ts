import express from "express";
import * as uc from "../controller/user.controller";
import { authMiddleware, permissionMiddleware } from "../middleware";

const router = express.Router();

router.post("/register", uc.register);
router.post("/login", uc.login);
router.get("/me", authMiddleware, uc.getMe);
router.get("/", authMiddleware, uc.getUsers);
router.get("/:id", [authMiddleware, permissionMiddleware], uc.getUserById);
router.delete("/:id", [authMiddleware, permissionMiddleware], uc.deleteUser);

export default router;
