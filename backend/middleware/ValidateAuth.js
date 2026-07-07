import jwt from "jsonwebtoken";
import { generateAccessToken, generateRefreshToken, } from "../utils/generateJWTToken.js";

const ValidateAuth = (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken;
        if (!accessToken) {
            return refresh(req, res, next);
        }
        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            return refresh(req, res, next);
        }
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }
};

const refresh = (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Login Fail , please login to access the resorces",
            });
        }
        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );
        const newAccessToken = generateAccessToken(decoded.id);
        const newRefreshToken = generateRefreshToken(decoded.id);
        res.cookie("accessToken", newAccessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 5 * 60 * 1000,
        });
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        req.user = {
            id: decoded.id,
        };
        next();
    } catch (err) {
        console.log(err);
        return res.status(401).json({
            success: false,
            message: "Refresh Token Expired",
        });
    }
};

export default ValidateAuth;