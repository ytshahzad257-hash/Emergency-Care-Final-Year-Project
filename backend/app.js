// const dotenv = require("dotenv");
// dotenv.config();
// const express = require("express");
// const mongoose = require("mongoose");
// const passport = require("passport");
// const session = require("express-session");
// const cors = require("cors");
// const http = require("http");
// const socketIo = require("socket.io");
// const path = require("path");
// const nodemailer = require("nodemailer"); // Added missing import

// // Route imports
// const authRoutes = require("./routes/authRoutes");
// const formRoutes = require("./routes/formRoutes");
// const DriverRoutes = require("./routes/driverRoutes");

// const app = express();

// //               MIDDLEWARE
// app.use(
// 	cors({
// 		origin: "http://localhost:3000",
// 		methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
// 		allowedHeaders: ["Content-Type", "Authorization"],
// 		credentials: true,
// 	})
// );

// // Nodemailer transporter setup
// const transporter = nodemailer.createTransport({
// 	service: "gmail",
// 	auth: {
// 		user: process.env.EMAIL_USER,
// 		pass: process.env.EMAIL_PASS,
// 	},
// });

// // Express middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Session configuration
// app.use(
// 	session({
// 		secret: process.env.SESSION_SECRET,
// 		resave: false,
// 		saveUninitialized: false,
// 		cookie: {
// 			secure: process.env.NODE_ENV === "production",
// 			maxAge: 24 * 60 * 60 * 1000, // 24 hours
// 		},
// 	})
// );

// // Passport initialization
// require("./config/passport");
// app.use(passport.initialize());
// app.use(passport.session());

// //               DATABASE CONNECTION
// mongoose
// 	.connect(process.env.MONGO_URI, {
// 		useNewUrlParser: true,
// 		useUnifiedTopology: true,
// 	})
// 	.then(() => console.log("✅ MongoDB connected successfully"))
// 	.catch((err) => console.error("❌ MongoDB connection error:", err));

// //                  ROUTES
// app.use("/", authRoutes); // Auth routes under /auth
// app.use("/", DriverRoutes); // Driver routes under /driver
// app.use("/api", formRoutes); // Form routes under /api

// //               SOCKET.IO SETUP
// const server = http.createServer(app);

// const io = socketIo(server, {
// 	cors: {
// 		origin: "http://localhost:3000",
// 		methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
// 		credentials: true,
// 	},
// });

// // Socket.IO connection handler
// io.on("connection", (socket) => {
// 	console.log("🔌 New client connected:", socket.id);

// 	// Example: Join a room based on user type
// 	socket.on("join-room", (room) => {
// 		socket.join(room);
// 		console.log(`User ${socket.id} joined room ${room}`);
// 	});

// 	// Handle real-time location updates
// 	socket.on("location-update", (data) => {
// 		io.to(data.room).emit("new-location", data);
// 	});

// 	socket.on("disconnect", () => {
// 		console.log("❌ Client disconnected:", socket.id);
// 	});
// });

// //               ERROR HANDLING

// app.use((err, req, res, next) => {
// 	console.error("🔥 Error:", err.stack);
// 	res.status(500).send("Something broke!");
// });

// //               START SERVER

// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
// 	console.log(`🚀 Server running on port ${PORT}`);
// 	console.log(`📧 Nodemailer configured for: ${process.env.EMAIL_USER}`);
// });

const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const session = require("express-session");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");
const path = require("path");
const nodemailer = require("nodemailer");

// Route imports
const authRoutes = require("./routes/authRoutes");
const formRoutes = require("./routes/formRoutes");
const DriverRoutes = require("./routes/driverRoutes");

const app = express();

// MIDDLEWARE
app.use(
	cors({
		origin: "http://localhost:3000",
		methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
		allowedHeaders: ["Content-Type", "Authorization"],
		credentials: true,
	})
);

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: process.env.EMAIL_USER,
		pass: process.env.EMAIL_PASS,
	},
});

// Express middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Session configuration
app.use(
	session({
		secret: process.env.SESSION_SECRET,
		resave: false,
		saveUninitialized: false,
		cookie: {
			secure: process.env.NODE_ENV === "production",
			maxAge: 24 * 60 * 60 * 1000, // 24 hours
		},
	})
);

// Passport initialization
require("./config/passport");
app.use(passport.initialize());
app.use(passport.session());

// DATABASE CONNECTION
mongoose
	.connect(process.env.MONGO_URI, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})
	.then(() => console.log("✅ MongoDB connected successfully"))
	.catch((err) => console.error("❌ MongoDB connection error:", err));

// ROUTES
app.use("/", authRoutes);
app.use("/", DriverRoutes);
app.use("/api", formRoutes);

// SOCKET.IO SETUP
const server = http.createServer(app);

const io = socketIo(server, {
	cors: {
		origin: "http://localhost:3000",
		methods: ["GET", "POST"],
		credentials: true,
	},
});

// Store connected admin users and real-time activity
const adminUsers = {};
const emergencyRequests = {};

io.on("connection", (socket) => {
	console.log("🔌 New client connected:", socket.id);

	// Handle admin joining
	socket.on("admin:join", (adminData) => {
		adminUsers[socket.id] = {
			role: adminData.role || 'admin',
			name: adminData.name || 'Admin',
			timestamp: new Date(),
		};
		socket.join("admin-room");
		console.log(`👮 Admin ${adminData.name} connected, joined admin-room`);
		
		// Notify other admins about new connection
		io.to("admin-room").emit("admin:online", {
			message: `${adminData.name} is now online`,
			adminCount: Object.keys(adminUsers).length,
		});
	});

	// Handle user joining (for real-time request tracking)
	socket.on("user:join", (userData) => {
		socket.join("user-room");
		console.log(`👤 User ${userData?.name || 'Unknown'} connected`);
	});

	// Listen for new emergency submissions (emitted from formController via API)
	socket.on("emergency:new", (emergencyData) => {
		console.log("🚨 New emergency request received:", emergencyData.id);
		emergencyRequests[emergencyData.id] = emergencyData;
		
		// Broadcast to all admins
		io.to("admin-room").emit("emergency:new", emergencyData);
		
		// Store in Socket.IO data for new connections
		socket.data.lastEmergency = emergencyData;
	});

	// Handle request status update
	socket.on("request:statusUpdate", (updateData) => {
		console.log(`✏️ Request ${updateData.requestId} status updated to: ${updateData.status}`);
		
		// Update stored data
		if (emergencyRequests[updateData.requestId]) {
			emergencyRequests[updateData.requestId].status = updateData.status;
		}
		
		// Broadcast to all admins
		io.to("admin-room").emit("request:statusUpdated", updateData);
	});

	// Handle chat messages between admin and user
	socket.on("message", (messageData) => {
		console.log("💬 Message received:", messageData);
		socket.broadcast.emit("message", messageData);
	});

	// Handle disconnection
	socket.on("disconnect", () => {
		const admin = adminUsers[socket.id];
		if (admin) {
			console.log(`👮 Admin ${admin.name} disconnected`);
			delete adminUsers[socket.id];
			
			// Notify other admins
			io.to("admin-room").emit("admin:offline", {
				message: `${admin.name} is now offline`,
				adminCount: Object.keys(adminUsers).length,
			});
		} else {
			console.log("❌ Client disconnected:", socket.id);
		}
	});
});

// Make io accessible to routes for emitting events
app.locals.io = io;
app.locals.io.adminUsers = adminUsers;
app.locals.io.emergencyRequests = emergencyRequests;

// ERROR HANDLING
app.use((err, req, res, next) => {
	console.error("🔥 Error:", err.stack);
	res.status(500).send("Something broke!");
});

// START SERVER
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
	console.log(`🚀 Server running on port ${PORT}`);
});
