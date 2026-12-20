const express = require("express");
const router = express.Router();

const { signin, login, googleLogin, logout } = require("../Controllers/Auth");
const { loginlimiter, signuplimiter } = require("../Middlewares/ratelimiter");
const { otpverify, resetotpverify } = require("../Controllers/otpverify");
const { forgototp, resetpassword } = require("../Controllers/resetpassandotp");
const { upload_notes, deleteNote, downloadNote, uploadProfilePhoto } = require("../Controllers/uploadnotes");
const { auth } = require("../Middlewares/auth");
const { isAdmin } = require("../Middlewares/isAdmin");
const { get_profile, update_profile } = require("../Controllers/profile");
const { getMyNotes } = require("../Controllers/mynotes");
const { getAllNotes } = require("../Controllers/notes");
const { toggleBookmark, getBookmarks } = require("../Controllers/bookmark");
const { getAllStudents } = require("../Controllers/AdminController/allstudents");
const { getAllNote } = require("../Controllers/AdminController/allNotes");
const { update_approved, update_rejected } = require("../Controllers/AdminController/updatestatus");
const { blockUser, activeUser } = require("../Controllers/AdminController/blockUser");
const { reportNote, getMyReports, getAllReports, resolveReport } = require("../Controllers/report");



const upload = require("../Config/multer");

router.post("/signin", signuplimiter, signin);
router.post("/login", loginlimiter, login);
router.post("/verify-otp", otpverify);
router.post("/reset_otp", forgototp);
router.post("/reset_otp_verify", resetotpverify);
router.post("/reset_password", resetpassword);
router.get("/get_profile", auth, get_profile);
router.post("/update_profile", auth, update_profile);
router.post("/logout", logout);
router.get("/get_my_notes", auth, getMyNotes);
router.delete("/delete_note", auth, deleteNote);
router.get("/get_all_notes", getAllNotes);
router.get("/download/:noteId", auth, downloadNote);
router.post("/toggle_bookmark/:noteId", auth, toggleBookmark);
router.get("/get_bookmarks", auth, getBookmarks);
router.get("/admin/get_all_students", auth, isAdmin, getAllStudents);
router.get("/admin/notes", auth, isAdmin, getAllNote);
router.patch("/admin/update_approved/:noteId", auth, isAdmin, update_approved);
router.patch("/admin/update_rejected/:noteId", auth, isAdmin, update_rejected);
router.patch("/admin/update_status_user/block/:id", auth, isAdmin, blockUser);
router.patch("/admin/update_status_user/unblock/:id", auth, isAdmin, activeUser);
router.post("/report_note/:noteId", auth, reportNote);
router.get("/get_my_reports", auth, getMyReports);
router.get("/admin/reports", auth, isAdmin, getAllReports);
router.patch("/admin/resolve_report/:reportId", auth, isAdmin, resolveReport);

router.post(
    "/upload_note",
    auth,
    upload.single("file"),
    upload_notes
);

router.post(
    "/profile/upload-photo",
    auth,
    upload.profileUpload.single("profileImage"),
    uploadProfilePhoto
);

router.post("/google-login", googleLogin);

module.exports = router;