
const Upload = require("../../Models/upload");

const update_approved = async (req, res) => {
    try {

        const { noteId } = req.params;
        const userId = req.user.id;

        const note = await Upload.findOneAndUpdate(
            { _id: noteId },
            {
                status: "Approved",
                reviewedBy: userId
            },
            { new: true }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found or already reviewed"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note Approved Successfully.",
            note
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};


const update_rejected = async (req, res) => {
    try {

        const { noteId } = req.params;
        const userId = req.user.id;

        const note = await Upload.findOneAndUpdate(
            { _id: noteId },
            {
                status: "Rejected",
                reviewedBy: userId
            },
            { new: true }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found or already reviewed"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note Rejected Successfully.",
            note
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = {
    update_approved,
    update_rejected
};
