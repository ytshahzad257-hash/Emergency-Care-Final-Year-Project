const mongoose = require("mongoose");

const formDataSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	phone: {
		type: String,
		required: true,
	},
	email: String,
	contact: String,
	emergencyType: {
		type: String,
		required: true,
	},
	priority: {
		type: String,
		enum: ['low', 'medium', 'high'],
		default: 'medium',
	},
	latitude: {
		type: Number,
		required: true,
	},
	longitude: {
		type: Number,
		required: true,
	},
	location: {
		type: String,
		required: true,
	},
	description: String,
	landmark: String,
	building: String,
	photo: String,
	timestamp: { type: Date, default: Date.now },
	createdAt: { type: Date, default: Date.now, expires: 86400 }, // 86400 seconds = 1 day
	updatedAt: { type: Date, default: Date.now },
	status: {
		type: String,
		enum: ['pending', 'assigned', 'dispatched', 'completed', 'cancelled'],
		default: 'pending',
	},
	notes: String,
	assignedDriver: {
		driverId: String,
		driverName: String,
		vehicleNumber: String,
	},
});

// Index for sorting and filtering
formDataSchema.index({ timestamp: -1 });
formDataSchema.index({ status: 1 });
formDataSchema.index({ priority: 1 });
formDataSchema.index({ createdAt: 1 });

module.exports = mongoose.model("FormData", formDataSchema);
