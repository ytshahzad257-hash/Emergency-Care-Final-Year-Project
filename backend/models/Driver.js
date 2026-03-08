const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const driverSchema = new Schema({
	name: {
		type: String,
		required: true,
	},
	image: {
		type: String,
	},
	contact: {
		type: String,
		required: true,
	},
	email: {
		type: String,
		required: true,
	},
	state: {
		type: String,
		enum: ["available", "unavailable", "onway"], // Allowed values
		default: "available", // Optional: Set a default value
	},
	cityName: {
		type: String,
	},
	coordinates: {
		type: [Number],
		required: true,
	},
	createdAt: {
		type: Date,
		default: Date.now,
	},
});

module.exports = mongoose.model("Driver", driverSchema);
