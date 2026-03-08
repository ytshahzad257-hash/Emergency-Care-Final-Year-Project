const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register a new user
exports.register = async (req, res) => {
	try {
		const { email, password, name } = req.body;

		// Check if user already exists
		let user = await User.findOne({ email });
		if (user) {
			return res.status(400).json({ message: "User already exists" });
		}

		// Hash password
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// Create new user
		user = new User({ email, password: hashedPassword, name });
		await user.save();

		res.status(201).json({ message: "User registered successfully" });
	} catch (err) {
		res.status(500).json({ message: "Server error", error: err.message });
	}
};

// Login user
exports.login = async (req, res) => {
	try {
		const { email, password } = req.body;

		// Check if user exists
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		// Validate password
		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		// Generate JWT token
		const token = jwt.sign(
			{ userId: user._id, name: user.name, role: user.role },
			process.env.JWT_SECRET,
			{
				expiresIn: "1h",
			}
		);
		res.status(200).json({
			token,
			user: { _id: user._id, name: user.name, role: user.role },
		});
	} catch (err) {
		res.status(500).json({ message: "Server error", error: err.message });
	}
};

// Google OAuth callback
exports.googleCallback = (req, res) => {
	// Generate a JWT token
	const token = jwt.sign(
		{
			userId: req.user._id,
			name: req.user.name,
			role: req.user.role,
			email: req.user.email,
		},
		process.env.JWT_SECRET,
		{ expiresIn: "1h" }
	);

	// Set the JWT token in a secure, httpOnly cookie
	res.cookie("token", token, {
		httpOnly: true, // Prevent access from JavaScript
		secure: process.env.NODE_ENV === "production", // Use secure cookies in production
		sameSite: "Lax", // Prevent CSRF attacks
		maxAge: 3600000, // 1 hour
	});

	// Set the user data in a non-httpOnly cookie (accessible to JavaScript)
	res.cookie("user", JSON.stringify(req.user), {
		httpOnly: false, // Allow access from JavaScript
		secure: process.env.NODE_ENV === "production", // Use secure cookies in production
		sameSite: "Lax", // Prevent CSRF attacks
		maxAge: 3600000, // 1 hour
	});

	// Redirect to the frontend
	res.redirect("http://localhost:3000");
};
