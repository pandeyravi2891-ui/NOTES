const Upload = require("../Models/upload");

const getMyNotes = async (req, res) => {
    try {
        const userId = req.user.id;

        const notes = await Upload.find({
            uploadedBy: userId
        })
        .sort({ createdAt: -1 })
        .lean();

        return res.status(200).json({
            success: true,
            totalNotes: notes.length,
            notes
        });

    } catch (error) {
        console.error("Get My Notes Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch your notes."
        });
    }
};

module.exports = {
    getMyNotes
};