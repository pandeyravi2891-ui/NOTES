const User = require("../../Models/user");

exports.getAllStudents = async (req, res) => {
    try {

      
        const allUsers = await User.find({role : "Student"});

        const totalStudents = await User.countDocuments({
            role: "Student"
        });

        return res.status(200).json({
            success: true,
            totalStudents,
            allUsers
        });


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

