import express from "express";
import { createProducts, deleteProduct, getAllfeatured, getAllProducts, getProductsByCategory, getRecommendedProducts, toggleFeaturedProduct } from "../controller/product.controller.js";
import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",protectRoute, adminRoute, getAllProducts);
router.get("/featured", getAllfeatured);
router.post("/",protectRoute, adminRoute, createProducts );
router.delete("/:id",protectRoute, adminRoute, deleteProduct );
router.get("/category/:category", getProductsByCategory);
router.get("/recommendations", getRecommendedProducts);
router.patch("/:id", protectRoute, adminRoute, toggleFeaturedProduct);

export default router;