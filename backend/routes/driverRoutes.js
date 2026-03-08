const express = require("express");
const router = express.Router();
const Driver = require("../models/Driver");
const User = require("../models/User");
const multer = require("multer");
const bcrypt = require("bcrypt");
const path = require("path"); // For password hashing
const nodemailer = require("nodemailer");
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, "uploads/drivers/"); // Make sure this directory exists
	},
	filename: function (req, file, cb) {
		cb(null, Date.now() + path.extname(file.originalname));
	},
});

// File filter to only accept images
const fileFilter = (req, file, cb) => {
	if (file.mimetype.startsWith("image/")) {
		cb(null, true);
	} else {
		cb(new Error("Only image files are allowed!"), false);
	}
};

const upload = multer({
	storage: storage,
	fileFilter: fileFilter,
	limits: { fileSize: 1024 * 1024 * 5 }, // 5MB limit
});
router.post("/createdriver", async (req, res, next) => {
	try {
		const { email } = req.body;
		// Check if user with this email already exists
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(400).json({
				message: "Email already in use",
				field: "email",
			});
		}

		// If email doesn't exist, proceed to upload
		upload.single("image")(req, res, async (err) => {
			if (err) {
				return res.status(400).json({ message: err.message });
			}

			// Now proceed with user & driver creation
			try {
				const {
					name,
					email,
					contact,
					location,
					cordinates, // Note: You're sending 'cordinates' from frontend
					password,
				} = req.body;

				// Parse coordinates
				const coordinates = cordinates || req.body.cordinates;
				let parsedCoordinates = coordinates;
				if (typeof coordinates === "string") {
					parsedCoordinates = JSON.parse(coordinates);
				}

				// Register user
				const hashedPassword = await bcrypt.hash(password, 10);
				const user = new User({
					email: email,
					password: hashedPassword,
					name,
					role: "driver",
				});
				const savedUser = await user.save();

				// Handle image upload
				let imagePath = null;
				if (req.file) {
					imagePath = req.file.path.replace(/\\/g, "/").replace("uploads/", "");
				}

				// Create driver
				const driver = new Driver({
					_id: user._id,
					name,
					image: imagePath,
					contact,
					email,
					cityName: location,
					coordinates: parsedCoordinates,
					userId: savedUser._id,
				});
				const savedDriver = await driver.save();

				res.status(201).json({
					driver: savedDriver,
					user: {
						id: savedUser._id,
						email: savedUser.email,
						role: savedUser.role,
					},
				});
			} catch (error) {
				console.error("Error in /createdriver:", error);
				res.status(500).json({
					message: error.message || "Server error creating driver",
				});
			}
		});
	} catch (error) {
		console.error("Error before file upload:", error);
		res.status(500).json({ message: "Server error" });
	}
});

router.delete("/deletedrivers/:id", async (req, res) => {
	console.log(req.params);
	try {
		const { id } = req.params; // Get the driver ID from the URL

		// Step 1: Find the driver by ID
		const driver = await Driver.findById(id);
		if (!driver) {
			return res.status(404).json({ message: "Driver not found" });
		}

		// Step 2: Delete the associated user
		await User.findByIdAndDelete(id);

		// Step 3: Delete the driver
		await Driver.findByIdAndDelete(id);

		// Step 4: Return the response
		res
			.status(200)
			.json({ message: "Driver and associated user deleted successfully" });
	} catch (error) {
		res.status(400).json({ message: error.message });
	}
});

router.get("/alldrivers", async (req, res) => {
	try {
		// Step 1: Fetch all drivers from the database
		const drivers = await Driver.find();
		res.status(200).json(drivers);
	} catch (error) {
		res.status(400).json({ message: error.message });
	}
});

router.put("/updatadrivers/:id", upload.single("image"), async (req, res) => {
	try {
		const { id } = req.params;
		console.log("req_params", req.params.id);
		const { name, email, password, contact, location, state, cordinates } =
			req.body;

		// 1. Find the driver
		const driver = await Driver.findById(req.params.id);
		if (!driver) {
			return res.status(404).json({ message: "Driver not found" });
		}

		// 2. Find and update the linked user
		const user = await User.findById(driver._id); // Changed from driver._id to driver.userId
		if (!user) {
			return res.status(404).json({ message: "Associated user not found" });
		}

		// Update user email if changed
		if (email && email !== user.email) {
			const existingUser = await User.findOne({ email });
			if (existingUser) {
				return res.status(400).json({
					message: "Email already in use",
					field: "email",
				});
			}
			user.email = email;
		}

		// Only update password if a new one is provided
		if (password && password.trim() !== "") {
			user.password = await bcrypt.hash(password, 10);
			await user.save();
		} else {
			// Save other changes without updating password
			await user.save();
		}

		// 3. Handle image update
		let imagePath = driver.image;
		if (req.file) {
			// Delete old image if exists
			if (driver.image) {
				const fs = require("fs");
				const oldImagePath = path.join("uploads", driver.image);
				if (fs.existsSync(oldImagePath)) {
					fs.unlinkSync(oldImagePath);
				}
			}
			// Set new image path
			imagePath = req.file.path.replace(/\\/g, "/").replace("uploads/", "");
		}

		// 4. Parse coordinates
		let coordinates = driver.coordinates;
		if (cordinates) {
			try {
				coordinates =
					typeof cordinates === "string" ? JSON.parse(cordinates) : cordinates;
			} catch (e) {
				console.error("Error parsing coordinates:", e);
				coordinates = driver.coordinates;
			}
		}

		// 5. Update driver
		const updatedDriver = await Driver.findByIdAndUpdate(
			id,
			{
				name: name || driver.name,
				name: email || driver.email,
				contact: contact || driver.contact,
				location: location || driver.location,
				state: state || driver.state,
				coordinates,
				image: imagePath,
			},
			{ new: true }
		);

		res.status(200).json({
			message: "Driver updated successfully",
			driver: updatedDriver,
			user: {
				id: user._id,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Update error:", error);
		res.status(500).json({
			message: error.message || "Server error updating driver",
		});
	}
});

router.get("/getOneDriver/:id", async (req, res) => {
	const id = req.params.id;
	try {
		const driver = await Driver.findById(id);
		if (!driver) {
			return res.status(404).json({ message: "Driver not found" });
		}
		res.status(200).json(driver);
	} catch (error) {
		res.status(500).json({ message: "Server error getting driver" });
	}
});
// Add this state change endpoint
router.patch("/updatadrivers/:id/state", async (req, res) => {
	try {
		const { id } = req.params;
		const { state } = req.body;

		if (!["available", "unavailable", "onway"].includes(state)) {
			return res.status(400).json({ message: "Invalid state value" });
		}

		const updatedDriver = await Driver.findByIdAndUpdate(
			id,
			{ state },
			{ new: true }
		);

		if (!updatedDriver) {
			return res.status(404).json({ message: "Driver not found" });
		}

		res.status(200).json({
			message: "Driver state updated successfully",
			driver: updatedDriver,
		});
	} catch (error) {
		res.status(500).json({
			message: error.message || "Server error updating driver state",
		});
	}
});
const transporter = nodemailer.createTransport({
	service: "Gmail", // or another provider like "Outlook", "Yahoo", etc.
	auth: {
		user: process.env.EMAIL_USER || "abbasbahi289@gmail.com",
		pass: process.env.EMAIL_PASS || "fgcx thxe pyju xadd",
	},
});

router.post("/sendaddresstodriver", async (req, res) => {
	console.log("Full request body:", req.body);

	try {
		const { email, addresslink , whatsapp , location } = req.body;
 
		if (!email || !addresslink) {
			console.error("Missing parameters");
			return res.status(400).json({
				success: false,
				message: "Email and address link are required",
			});
		}

		// Enhanced email validation
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			console.error("Invalid email format:", email);
			return res.status(400).json({
				success: false,
				message: "Invalid email format",
			});
		}

		const mailOptions = {
			from: `"Emergency Dispatch" <${process.env.EMAIL_USER || "abbasbahi289@gmail.com"}>`,
			to: email,
			subject: "🚨 EMERGENCY: Location Assignment",
			html: `
				<div style="font-family: Arial, sans-serif;">
					<h2 style="color: #d9534f;">EMERGENCY LOCATION</h2>
					<p>Driver assignment required:</p>
					<p>locations ${location}:</p>
					<p>whatsapp no : ${whatsapp}</p
					<p style="margin: 20px 0;">
						<a href="${addresslink}" 
							style="background-color: #d9534f; color: white; padding: 10px 15px; 
							text-decoration: none; border-radius: 4px;">
							OPEN IN GOOGLE MAPS
						</a>
					</p>
					<p><strong>DO NOT IGNORE THIS ALERT</strong></p>
				</div>
			`,
			text: `EMERGENCY LOCATION: ${addresslink}\n\nOpen in Google Maps immediately.`,
			headers: {
				"X-Priority": "1",
				Importance: "high",
			},
		};

		const info = await transporter.sendMail(mailOptions);

		console.log("Email delivery report:", {
			to: email,
			status: info.response,
			messageId: info.messageId,
		});

		res.status(200).json({
			success: true,
			message: "Alert sent to driver",
			messageId: info.messageId,
		});
	} catch (error) {
		console.error("Complete email error:", {
			message: error.message,
			stack: error.stack,
			requestBody: req.body,
		});

		res.status(500).json({
			success: false,
			message: "Failed to send emergency alert",
			error: process.env.NODE_ENV === "development" ? error.message : undefined,
		});
	}
});




module.exports = router;
