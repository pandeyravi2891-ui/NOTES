
const Upload = require("../Models/upload");
const supabase = require("../Config/supabase");
const User = require("../Models/user");

const upload_notes = async (req, res) => {
    let uploadedFilePath = null;

    try {
        const {
            title,
            subject,
            topic,
            branch,
            semester,
            description
        } = req.body;

        const file = req.file;
        const userId = req.user.id;

        // 1. Validate required fields
        if (
            !title?.trim() ||
            !subject?.trim() ||
            !branch?.trim() ||
            !semester ||
            !file
        ) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        // 2. Upload file to Supabase
        const fileName = `${userId}/${Date.now()}-${file.originalname}`;

        const { data, error } = await supabase
            .storage
            .from("study-notes")
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false
            });

        if (error) {
            return res.status(500).json({
                success: false,
                message: "File upload failed"
            });
        }

        uploadedFilePath = data.path;

        // 3. Generate public URL
        const { data: urlData } = supabase
            .storage
            .from("study-notes")
            .getPublicUrl(uploadedFilePath);

        const fileUrl = urlData.publicUrl;

        // 4. Save note details in MongoDB
        const newUpload = new Upload({
            title,
            subject,
            topic,
            branch,
            semester: Number(semester),
            description,

            filePath: uploadedFilePath,
            fileUrl: fileUrl,
            fileName: file.originalname,

            uploadedBy: userId,
            reviewedBy: null,

        });

        await newUpload.save();

        await User.findByIdAndUpdate(
            userId,
            { $inc: { uploads: 1 } },
            { new: true }
        );

        // 5. Send success response
        return res.status(201).json({
            success: true,
            message: "Note uploaded successfully",
            upload: newUpload
        });

    } catch (error) {

        console.error("Upload Error:", error);

        // MongoDB save fail hone par Supabase file delete
        if (uploadedFilePath) {
            const { error: deleteError } = await supabase
                .storage
                .from("study-notes")
                .remove([uploadedFilePath]);

            if (deleteError) {
                console.error("Supabase Cleanup Error:", deleteError);
            }
        }

        return res.status(500).json({
            success: false,
            message: "Something went wrong while uploading note"
        });
    }
};


const deleteNote = async (req, res) => {
    try {
        const { noteId } = req.body;
        const userId = req.user.id;

        if (!noteId) {
            return res.status(400).json({
                success: false,
                message: "Note ID is required."
            });
        }

        // 1. Find note and verify ownership
        const note = await Upload.findOne({
            _id: noteId,
            uploadedBy: userId
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        // 2. Delete PDF from Supabase
        const { error } = await supabase
            .storage
            .from("study-notes")
            .remove([note.filePath]);

        if (error) {
            throw error;
        }

        // 3. Delete record from MongoDB
        await Upload.findByIdAndDelete(noteId);

        await User.updateMany(
            { bookmarks: noteId },
            {
                $pull: {
                    bookmarks: noteId
                }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully."
        });

    } catch (error) {
        console.error("Delete Note Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete note."
        });
    }
};


const downloadNote = async (req, res) => {
    try {
        const { noteId } = req.params;

        if (!noteId) {
            return res.status(400).json({
                success: false,
                message: "Note ID is required."
            });
        }

        // 1. Find approved note
        const note = await Upload.findOne({
            _id: noteId,
            status: "Approved"
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Approved note not found."
            });
        }

        // Download Supabase file
        const { data, error } = await supabase
            .storage
            .from("study-notes")
            .download(note.filePath);

        if (error || !data) {
            return res.status(500).json({
                success: false,
                message: "File download failed."
            });
        }

        const buffer = Buffer.from(await data.arrayBuffer());

        // Check PDF signature
        if (buffer.subarray(0, 5).toString() !== "%PDF-") {
            return res.status(500).json({
                success: false,
                message: "Invalid PDF file."
            });
        }

        // Update download count
        await Upload.findByIdAndUpdate(noteId, {
            $inc: { downloads: 1 }
        });

        res.setHeader("Content-Type", "application/pdf");

        res.setHeader(
            "Content-Disposition",
            `attachment; filename*=UTF-8''${encodeURIComponent(note.fileName)}`
        );

        return res.status(200).send(buffer);
    } catch (error) {
        console.error("Download Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong while downloading."
        });
    }
};

const uploadProfilePhoto = async (req, res) => {
    let uploadedFilePath = null;

    try {
        const userId = req.user.id;
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image."
            });
        }

        // Validate image type
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: "Only JPG, PNG and WEBP images are allowed."
            });
        }

        // Validate image size (2MB)
        if (file.size > 2 * 1024 * 1024) {
            return res.status(400).json({
                success: false,
                message: "Image size must be less than 2MB."
            });
        }

        // Upload to Supabase
        const fileName = `${userId}/${Date.now()}-${file.originalname}`;

        const { data, error } = await supabase
            .storage
            .from("profile-images")
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false
            });

        if (error) {
            throw error;
        }

        uploadedFilePath = data.path;

        // Generate public URL
        const { data: urlData } = supabase
            .storage
            .from("profile-images")
            .getPublicUrl(uploadedFilePath);

        const profileImage = urlData.publicUrl;

        // Update MongoDB
        const user = await User.findByIdAndUpdate(
            userId,
            {
                profileImage,
                profileImagePath: uploadedFilePath
            },
            { new: true }
        ).select("-password");

        if (!user) {
            throw new Error("User not found.");
        }

        return res.status(200).json({
            success: true,
            message: "Profile photo updated successfully.",
            user
        });

    } catch (error) {
        console.error("Profile Photo Upload Error:", error);

        // Cleanup uploaded file if DB update fails
        if (uploadedFilePath) {
            await supabase
                .storage
                .from("profile-images")
                .remove([uploadedFilePath]);
        }

        return res.status(500).json({
            success: false,
            message: "Profile photo upload failed."
        });
    }
};



module.exports = {
    upload_notes,
    deleteNote,
    downloadNote,
    uploadProfilePhoto
};
