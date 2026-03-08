const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
	googleId: String,
	email: { type: String, unique: true },
	name: String,
	password: String,
	role: {
		type: String,
		default: "user",
	},
});

module.exports = mongoose.model("User", userSchema);
