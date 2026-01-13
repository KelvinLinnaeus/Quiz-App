import { Router } from "express";
import { login, logout, register, resendOTP, verifyAccount } from "../controllers/auth";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.post("/verify-email", verifyAccount);
router.post("/resend-account-verification-otp", resendOTP);

export default router;
