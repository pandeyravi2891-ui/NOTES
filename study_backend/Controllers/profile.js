const User = require("../Models/user");

const get_profile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully.",
            user
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

const update_profile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { firstName, lastName, branch, semester } = req.body;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }
        user.firstName = firstName || user.firstName;
        user.lastName = lastName || user.lastName;
        user.branch = branch || user.branch;
        user.semester = semester || user.semester;
        await user.save();
        return res.status(200).json({
            success: true,
            message: "User updated successfully.",
            user
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

}

module.exports = {
    get_profile,
    update_profile
};