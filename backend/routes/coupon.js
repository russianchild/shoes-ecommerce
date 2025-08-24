import express from "express";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";
import { getCoupons, validatecoupon, getAllCoupons, createCoupon, deleteCoupon, toggleCouponStatus } from "../controller/coupon.controller.js";

const router = express.Router();

// User routes
router.get("/", protectRoute, getCoupons);
router.post("/validate", protectRoute, validatecoupon);

// Admin routes
router.get("/all", protectRoute, adminRoute, getAllCoupons);
router.post("/create", protectRoute, adminRoute, createCoupon);
router.delete("/:id", protectRoute, adminRoute, deleteCoupon);
router.patch("/:id/toggle", protectRoute, adminRoute, toggleCouponStatus);

export default router;