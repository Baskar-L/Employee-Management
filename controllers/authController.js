import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// ===========================================
// Login User
// POST : /api/auth/login
// Public
// ===========================================

const loginUser = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        // ==========================
        // Required Validation
        // ==========================

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });
        }

        // ==========================
        // Email Validation
        // ==========================

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format"
            });
        }

        // ==========================
        // Find User
        // ==========================

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

    

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

        // ==========================
        // Generate JWT
        // ==========================

        const token = generateToken(user._id);

        // ==========================
        // Success Response
        // ==========================

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        next(error);

    }
};

export {
    loginUser
};