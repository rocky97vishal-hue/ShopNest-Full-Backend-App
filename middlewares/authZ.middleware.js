// Importing the essentials
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

// authMiddleware function 
const authMiddleware = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({
                    message: "Access Denied. Token Missing"
                });
            }
            const token = authHeader.split(" ")[1];
            // Verifying using jwt 
            const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
            const user = await userModel.findById(verifyToken.userId).select("-password");
            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }
            // Attaching the user
            req.user = user;
            if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
                return res.status(403).json({
                    message: "Forbidden"
                });
            }

            next();

        }
        catch (err) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

    }
};

// Exporting the essential functions
module.exports = authMiddleware;