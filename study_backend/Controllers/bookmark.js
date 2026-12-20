const User = require("../Models/user");
const Upload = require("../Models/upload");

// Add / Remove Bookmark
const toggleBookmark = async (req, res) => {
    try {
        const userId = req.user.id;
        const { noteId } = req.params;

        const note = await Upload.findById(noteId);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const alreadyBookmarked = user.bookmarks.some(
            id => id.toString() === noteId
        );

        if (alreadyBookmarked) {
            user.bookmarks.pull(noteId);
        } else {
            user.bookmarks.push(noteId);
        }

        await user.save();

        return res.status(200).json({
            success: true,
            bookmarked: !alreadyBookmarked,
            message: alreadyBookmarked
                ? "Bookmark removed"
                : "Bookmark added"
        });

    } catch (error) {
        console.log("Bookmark Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

const getBookmarks = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate("bookmarks");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            bookmarks: user.bookmarks
        });

    } catch (error) {
        console.log("Get Bookmarks Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

module.exports = { toggleBookmark , getBookmarks};