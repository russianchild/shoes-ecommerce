import express from "express";
import { login, logout, signup, refreshtokens, getProfile } from "../controller/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh", refreshtokens)
router.post("/profile", getProfile)

export default router;
