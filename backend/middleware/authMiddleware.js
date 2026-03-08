const jwt = require("jsonwebtoken");

// Basic authentication middleware
module.exports = (req, res, next) => {
	const token = req.header("Authorization")?.split(" ")[1]; // Extract token

	if (!token) {
		return res.status(401).json({ 
			success: false,
			message: "Access denied. No token provided." 
		});
	}

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = decoded.userId;
		req.userRole = decoded.role || 'user';
		req.user = decoded;
		next();
	} catch (err) {
		return res.status(401).json({ 
			success: false,
			message: "Invalid or expired token" 
		});
	}
};

// Admin-only authentication middleware
module.exports.adminAuth = (req, res, next) => {
	const token = req.header("Authorization")?.split(" ")[1]; // Extract token

	if (!token) {
		return res.status(401).json({ 
			success: false,
			message: "Access denied. No token provided." 
		});
	}

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = decoded.userId;
		req.userRole = decoded.role || 'user';
		req.user = decoded;

		// Check if user has admin role
		if (req.userRole !== 'admin') {
			console.warn(`❌ Unauthorized admin access attempt by user: ${req.userId}`);
			return res.status(403).json({ 
				success: false,
				message: "Access denied. Admin privileges required." 
			});
		}

		console.log(`✅ Admin access granted to user: ${req.userId}`);
		next();
	} catch (err) {
		console.error('❌ Token verification error:', err.message);
		return res.status(401).json({ 
			success: false,
			message: "Invalid or expired token" 
		});
	}
};
