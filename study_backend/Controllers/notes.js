const Upload = require("../Models/upload");

const getAllNotes = async (req, res) => {
    try {
        const notes = await Upload.find({
            status: "Approved"
        })
        .populate("uploadedBy", "firstName lastName")
        .sort({ createdAt: -1 })
        .lean();

        return res.status(200).json({
            success: true,
            totalNotes: notes.length,
            notes
        });

    } catch (error) {
        console.error("Get All Notes Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch notes."
        });
    }
};

module.exports = { getAllNotes };