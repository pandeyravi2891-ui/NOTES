const User = require("../../Models/user")

const blockUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndUpdate({ _id: id }, { status: "Blocked" }, { new: true })
        return res.status(200).json({
            message: "User blocked successfully",
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

const activeUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.findByIdAndUpdate({ _id: id }, { status: "Active" }, { new: true })
        return res.status(200).json({
            message: "User activated successfully",
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

module.exports = {
    blockUser,
    activeUser  
}