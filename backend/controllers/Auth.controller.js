import { OAuth2Client } from "google-auth-library";
import User from "../Models/UserModel.js";
import { generateAccessToken, generateRefreshToken } from "../utils/generateJWTToken.js";

export const logout = (req, res) => {
    res.clearCookie("accessToken", { httpOnly: true, sameSite: "lax" });
    res.clearCookie("refreshToken", { httpOnly: true, sameSite: "lax" });
    return res.status(200).json({ success: true, message: "Logged out successfully" });
};

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.status(400).json({
                success: false,
                message: "Google credential is required"
            });
        }
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        let user = await User.findOne({
            email: payload.email
        });
        if (!user) {
            user = await User.create({
                googleId: payload.sub,
                name: payload.name,
                email: payload.email,
                avatar: payload.picture,
            });
        }
        const token = generateAccessToken(user._id);
        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 5 * 60 * 1000
        });

        const refreshToken = generateRefreshToken(user._id);
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });


        return res.status(200).json({
            success: true,
            message: "Login Successful",
            user,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Google Login Failed"
        });

    }
};