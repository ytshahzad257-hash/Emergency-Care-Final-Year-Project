// utils/multerConfig.js
const multer = require("multer");
const path = require("path");

// Set up storage engine for multer
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, "uploads/"); // Save files in the 'uploads' folder
	},
	filename: function (req, file, cb) {
		// Generate a unique filename
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(null, uniqueSuffix + path.extname(file.originalname)); // Append the file extension
	},
});

// Initialize multer with the storage engine
const upload = multer({ storage: storage });

module.exports = upload;
