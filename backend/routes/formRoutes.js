const express = require("express");
const formController = require("../controllers/formController");
const authMiddleware = require("../middleware/authMiddleware");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "uploads/");
	},
	filename: (req, file, cb) => {
		cb(null, Date.now() + "-" + file.originalname);
	},
});

const upload = multer({ storage });

// Submit form data - now using upload.single() for a single file
router.post("/submit", upload.single("photo"), formController.submitForm);

// Get all form data
router.get("/forms", formController.getAllForms);

// Admin routes - Get recent requests for dashboard (requires admin auth)
router.get("/admin/requests", authMiddleware.adminAuth, formController.getRecentRequests);

// Admin route - Get single request details (requires admin auth)
router.get("/admin/requests/:requestId", authMiddleware.adminAuth, formController.getRequestDetails);

// Admin route - Update request status (dispatch, complete, cancel) (requires admin auth)
router.put("/admin/requests/:requestId/status", authMiddleware.adminAuth, formController.updateRequestStatus);

// Manual cleanup endpoint (optional)
router.delete("/cleanup", formController.cleanupForms);

module.exports = router;
