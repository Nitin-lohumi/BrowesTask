import User from "../Models/UserModel.js";

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-__v");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        return res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};