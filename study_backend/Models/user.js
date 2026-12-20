
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        default: ""
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        default: null
    },

    googleId: {
        type: String,
        default: null
    },

    token: {
        type: String
    },

    branch: {
        type: String,
        default: null
    },

    semester: {
        type: String,
        default: null
    },

    role: {
        type: String,
        enum: ["Admin", "Student"],
        default: "Student"
    },

    created_at: {
        type: Date,
        default: Date.now()
    },

    bookmarks: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Upload"
        }
    ],

    status: {
        type: String,
        enum: ["Active", "Blocked"],
        default: "Active"
    },

    uploads: {
        type: Number,
        default: 0
    },

    profileImage: {
        type: String,
        default: null
    },

    profileImagePath: {
        type: String,
        default: ""
    }


});

module.exports =
    mongoose.models.User || mongoose.model("User", userSchema);
