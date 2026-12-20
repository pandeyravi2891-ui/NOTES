const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    subject: {
        type: String,
        required: true
    },

    branch: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    filePath : {
        type : String,
        required : true,
    },

    fileUrl: {
        type: String,
        required: true
    },

    fileName : {
        type : String,
        required : true
    },

    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    },

    downloads :{
        type : Number,
        default : 0
    },

    rejectionReason: String

}, { timestamps: true });

module.exports =
  mongoose.models.Upload || mongoose.model("Upload", noteSchema);