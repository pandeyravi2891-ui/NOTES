const Report = require("../Models/report");
const Upload = require("../Models/upload");

// Student: Report a note
const reportNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const { reason } = req.body;
    const userId = req.user.id;

    if (!reason || !reason.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a reason for reporting this note.",
      });
    }

    const note = await Upload.findById(noteId);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found.",
      });
    }

    const existingPendingReport = await Report.findOne({
      note: noteId,
      reportedBy: userId,
      status: "Pending",
    });

    if (existingPendingReport) {
      return res.status(400).json({
        success: false,
        message: "You have already reported this note.",
      });
    }

    const report = await Report.create({
      note: noteId,
      reportedBy: userId,
      reason: reason.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Note reported successfully. Admin will review it soon.",
      report,
    });
  } catch (error) {
    console.error("Report Note Error:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while reporting note.",
    });
  }
};

// Student: Get current user's submitted reports
const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ reportedBy: req.user.id })
      .populate("note", "title subject branch semester")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      reports,
    });
  } catch (error) {
    console.error("Get My Reports Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch your reports.",
    });
  }
};

// Admin: Get all reported notes
const getAllReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("note", "title subject branch semester fileUrl")
      .populate("reportedBy", "firstName lastName email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      reports,
    });
  } catch (error) {
    console.error("Get Reports Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch reports.",
    });
  }
};

// Admin: Mark a report as resolved
const resolveReport = async (req, res) => {
  try {
    const { reportId } = req.params;

    const report = await Report.findByIdAndUpdate(
      reportId,
      {
        status: "Resolved",
        resolvedBy: req.user.id,
      },
      { new: true }
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Report marked as resolved.",
      report,
    });
  } catch (error) {
    console.error("Resolve Report Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to resolve report.",
    });
  }
};

module.exports = {
  reportNote,
  getMyReports,
  getAllReports,
  resolveReport,
};
