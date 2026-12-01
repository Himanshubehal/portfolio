import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: "Email and Password required" });

        const emailMatch = email === process.env.ADMIN_EMAIL;
        if (!emailMatch)
            return res.status(401).json({ message: "Invalid email or password" });
        const passwordMatch = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD,
        );
        if (!passwordMatch)
            return res.status(401).json({ message: "Invalid email or password" });

        const token = jwt.sign(
            {
                role: "admin",
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" },
        );

        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Login failed" });
    }
});

export default router;
