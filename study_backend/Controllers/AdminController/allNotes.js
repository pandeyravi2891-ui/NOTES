const Upload = require("../../Models/upload");

exports.getAllNote = async (req, res) => {
    try {
        const notes = await Upload.find()
            .populate("uploadedBy", "firstName lastName email")
            .sort({ createdAt: -1 });

        const totalNotes = await Upload.countDocuments();
        const pendingNotes = await Upload.find({
            status: "Pending"
        })
            .populate("uploadedBy", "firstName lastName email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalNotes,
            notes,
            totalpendingnotes : pendingNotes.length,
            pendingNotes
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};