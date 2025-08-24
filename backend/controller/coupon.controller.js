import Coupon from "../models/coupon.model.js";

export const getCoupons = async (req, res) => {
    try {
        const coupon = await Coupon.find({isActive:true});
        res.json(coupon || null);

        
    } catch (error) {
        console.log("Error in coupon", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const validatecoupon = async (req, res) => {
    try {
      	const { code } = req.body;
		const coupon = await Coupon.findOne({ code: code, isActive: true });  

        		if (!coupon) {
			return res.status(404).json({ message: "Coupon not found" });
		}

		if (coupon.expirationDate < new Date()) {
			coupon.isActive = false;
			await coupon.save();
			return res.status(404).json({ message: "Coupon expired" });
		}

		res.json({
			message: "Coupon is valid",
			code: coupon.code,
			discountPercentage: coupon.discountPercentage,
		});
    } catch (error) {
        console.log("Error in coupon", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
    }
}

// Admin methods
export const getAllCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find({});
        res.json(coupons);
    } catch (error) {
        console.log("Error in getAllCoupons", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const createCoupon = async (req, res) => {
    try {
        const { code, discountPercentage, expirationDate } = req.body;
        
        const existingCoupon = await Coupon.findOne({ code });
        if (existingCoupon) {
            return res.status(400).json({ message: "Coupon code already exists" });
        }

        const coupon = new Coupon({
            code,
            discountPercentage,
            expirationDate,
            isActive: true
        });

        await coupon.save();
        res.status(201).json(coupon);
    } catch (error) {
        console.log("Error in createCoupon", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const deleteCoupon = async (req, res) => {
    try {
        const { id } = req.params;
        await Coupon.findByIdAndDelete(id);
        res.json({ message: "Coupon deleted successfully" });
    } catch (error) {
        console.log("Error in deleteCoupon", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const toggleCouponStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const coupon = await Coupon.findById(id);
        
        if (!coupon) {
            return res.status(404).json({ message: "Coupon not found" });
        }

        coupon.isActive = !coupon.isActive;
        await coupon.save();
        
        res.json({ isActive: coupon.isActive });
    } catch (error) {
        console.log("Error in toggleCouponStatus", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}