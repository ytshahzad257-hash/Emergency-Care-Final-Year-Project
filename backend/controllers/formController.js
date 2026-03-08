const FormData = require("../models/FormData");

// Submit form (automatically expires after 1 day)
exports.submitForm = async (req, res) => {
	try {
		console.log('📝 Received form submission:', {
			body: req.body,
			file: req.file ? { originalname: req.file.originalname, size: req.file.size } : null,
		});

		// Extract fields from request
		const {
			name,
			phone,
			email,
			contact,
			emergencyType,
			priority,
			latitude,
			longitude,
			location,
			description,
			landmark,
			building,
			timestamp,
		} = req.body;

		// Validate required fields
		const missingFields = [];
		if (!name || name.toString().trim() === '') missingFields.push('name');
		if (!phone || phone.toString().trim() === '') missingFields.push('phone');
		if (!emergencyType || emergencyType.toString().trim() === '') missingFields.push('emergencyType');
		if (!latitude || latitude === 'undefined') missingFields.push('latitude');
		if (!longitude || longitude === 'undefined') missingFields.push('longitude');
		if (!location || location.toString().trim() === '') missingFields.push('location');

		if (missingFields.length > 0) {
			console.warn('⚠️ Missing required fields:', missingFields);
			return res.status(400).json({
				message: `Missing required fields: ${missingFields.join(', ')}`,
				missingFields,
			});
		}

		// Validate latitude and longitude are numbers
		const parsedLat = parseFloat(latitude);
		const parsedLng = parseFloat(longitude);

		if (isNaN(parsedLat) || isNaN(parsedLng)) {
			console.warn('⚠️ Invalid coordinates:', { latitude, longitude });
			return res.status(400).json({
				message: 'Invalid latitude or longitude values',
			});
		}

		// Validate phone format (basic validation)
		const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
		if (!phoneRegex.test(phone)) {
			console.warn('⚠️ Invalid phone format:', phone);
			return res.status(400).json({
				message: 'Invalid phone number format',
			});
		}

		// Create photo path if file is uploaded
		let photoPath = null;
		if (req.file) {
			photoPath = req.file.path;
			console.log('📸 File uploaded:', photoPath);
		}

		// Create FormData object
		const formData = new FormData({
			name: name.toString().trim(),
			phone: phone.toString().trim(),
			email: email ? email.toString().trim() : null,
			contact: contact ? contact.toString().trim() : null,
			emergencyType: emergencyType.toString().trim(),
			priority: priority || 'medium',
			latitude: parsedLat,
			longitude: parsedLng,
			location: location.toString().trim(),
			description: description ? description.toString().trim() : null,
			landmark: landmark ? landmark.toString().trim() : null,
			building: building ? building.toString().trim() : null,
			photo: photoPath,
			timestamp: timestamp ? new Date(timestamp) : new Date(),
			status: 'pending',
		});

		// Save to database
		const savedData = await formData.save();
		console.log('✅ Form submitted successfully:', savedData._id);

		// Emit Socket.IO event to admins for real-time update
		try {
			if (req.app?.locals?.io) {
				req.app.locals.io.to('admin-room').emit('emergency:new', {
					id: savedData._id,
					name: savedData.name,
					phone: savedData.phone,
					emergencyType: savedData.emergencyType,
					priority: savedData.priority,
					location: savedData.location,
					latitude: savedData.latitude,
					longitude: savedData.longitude,
					timestamp: savedData.timestamp,
					status: savedData.status,
					description: savedData.description,
					landmark: savedData.landmark,
					building: savedData.building,
				});
				console.log('📡 Emitted emergency:new event to admin room');
			}
		} catch (ioError) {
			console.warn('⚠️ Socket.IO event not emitted:', ioError.message);
		}

		// Calculate expiration
		const expiresAt = new Date(Date.now() + 86400000); // 1 day in milliseconds
		const expiresInSeconds = Math.floor((expiresAt - new Date()) / 1000);

		res.status(201).json({
			message: 'Emergency request submitted successfully. Help is being dispatched to your location.',
			success: true,
			data: {
				id: savedData._id,
				name: savedData.name,
				emergencyType: savedData.emergencyType,
				location: savedData.location,
				priority: savedData.priority,
				coordinates: {
					latitude: savedData.latitude,
					longitude: savedData.longitude,
				},
				timestamp: savedData.timestamp,
				expiresAt,
				expiresInSeconds,
			},
		});
	} catch (err) {
		console.error('❌ Error submitting form:', err);
		res.status(500).json({
			message: 'Failed to submit emergency request. Please try again.',
			success: false,
			error: process.env.NODE_ENV === 'development' ? err.message : 'Server error',
		});
	}
};
exports.sendAddressToDriver = async (req, res) => {
	const { email, addresslink } = req.body;

	if (!email || !addresslink) {
		return res.status(400).json({
			success: false,
			message: "Email and address link are required",
		});
	}

	try {
		const mailOptions = {
			from: `"Emergency Response Team" <${process.env.EMAIL_USER}>`,
			to: email,
			subject: "New Emergency Location Assignment",
			html: `
		  <h2>Emergency Location Details</h2>
		  <p>You have been assigned to a new emergency location:</p>
		  <p><a href="${addresslink}" target="_blank">📍 View on Google Maps</a></p>
		  <p>Thank you for your prompt response!</p>
		`,
		};

		await transporter.sendMail(mailOptions); // Send email

		res.status(200).json({
			success: true,
			message: "Email sent successfully!",
		});
	} catch (error) {
		console.error("❌ Email failed:", error);
		res.status(500).json({
			success: false,
			message: "Failed to send email",
			error: error.message,
		});
	}
};

// Get all forms (only non-expired ones)
exports.getAllForms = async (req, res) => {
	try {
		const forms = await FormData.find();
		res.status(200).json(forms);
	} catch (err) {
		res.status(500).json({ message: "Server error", error: err.message });
	}
};

// Manual cleanup endpoint (optional)
exports.cleanupForms = async (req, res) => {
	try {
		// This will remove all expired documents immediately
		const result = await FormData.deleteMany({
			createdAt: { $lt: new Date(Date.now() - 86400000) },
		});

		res.status(200).json({
			message: "Cleanup completed",
			deletedCount: result.deletedCount,
		});
	} catch (err) {
		res.status(500).json({ message: "Cleanup failed", error: err.message });
	}
};

// Get recent emergency requests for admin dashboard
exports.getRecentRequests = async (req, res) => {
	try {
		const { status, priority, limit = 50, skip = 0 } = req.query;

		// Build filter
		let filter = {};
		if (status) filter.status = status;
		if (priority) filter.priority = priority;

		// Fetch requests sorted by most recent first
		const requests = await FormData.find(filter)
			.sort({ timestamp: -1, createdAt: -1 })
			.limit(parseInt(limit))
			.skip(parseInt(skip))
			.lean(); // Use lean for performance

		// Get total count for pagination
		const total = await FormData.countDocuments(filter);

		// Calculate stats
		const stats = {
			total: total,
			pending: await FormData.countDocuments({ status: 'pending' }),
			dispatched: await FormData.countDocuments({ status: 'dispatched' }),
			completed: await FormData.countDocuments({ status: 'completed' }),
			cancelled: await FormData.countDocuments({ status: 'cancelled' }),
		};

		console.log('📊 Fetching recent requests:', { count: requests.length, total, stats });

		res.status(200).json({
			success: true,
			data: requests,
			stats,
			pagination: {
				total,
				limit: parseInt(limit),
				skip: parseInt(skip),
				hasMore: parseInt(skip) + parseInt(limit) < total,
			},
		});
	} catch (err) {
		console.error('❌ Error fetching recent requests:', err);
		res.status(500).json({
			success: false,
			message: 'Failed to fetch requests',
			error: process.env.NODE_ENV === 'development' ? err.message : 'Server error',
		});
	}
};

// Update request status (dispatch, complete, cancel)
exports.updateRequestStatus = async (req, res) => {
	try {
		const { requestId, status, notes } = req.body;

		// Validate request ID and status
		if (!requestId) {
			return res.status(400).json({
				success: false,
				message: 'Request ID is required',
			});
		}

		const validStatuses = ['pending', 'dispatched', 'completed', 'cancelled'];
		if (!validStatuses.includes(status)) {
			return res.status(400).json({
				success: false,
				message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
			});
		}

		// Find and update the request
		const updatedRequest = await FormData.findByIdAndUpdate(
			requestId,
			{
				status: status,
				updatedAt: new Date(),
				...(notes && { notes: notes }),
			},
			{ new: true, runValidators: false }
		);

		if (!updatedRequest) {
			return res.status(404).json({
				success: false,
				message: 'Request not found',
			});
		}

		console.log(`✅ Request ${requestId} status updated to: ${status}`);

		// Emit Socket.IO event to admins for real-time update
		try {
			if (req.app?.locals?.io) {
				req.app.locals.io.to('admin-room').emit('request:statusUpdated', {
					id: updatedRequest._id,
					status: updatedRequest.status,
					updatedAt: updatedRequest.updatedAt,
					notes: updatedRequest.notes,
					name: updatedRequest.name,
					location: updatedRequest.location,
				});
				console.log('📡 Emitted request:statusUpdated event to admin room');
			}
		} catch (ioError) {
			console.warn('⚠️ Socket.IO event not emitted:', ioError.message);
		}

		res.status(200).json({
			success: true,
			message: `Request status updated to ${status}`,
			data: updatedRequest,
		});
	} catch (err) {
		console.error('❌ Error updating request status:', err);
		res.status(500).json({
			success: false,
			message: 'Failed to update request status',
			error: process.env.NODE_ENV === 'development' ? err.message : 'Server error',
		});
	}
};

// Get single request details
exports.getRequestDetails = async (req, res) => {
	try {
		const { requestId } = req.params;

		const request = await FormData.findById(requestId);

		if (!request) {
			return res.status(404).json({
				success: false,
				message: 'Request not found',
			});
		}

		console.log(`📋 Fetching request details: ${requestId}`);

		res.status(200).json({
			success: true,
			data: request,
		});
	} catch (err) {
		console.error('❌ Error fetching request details:', err);
		res.status(500).json({
			success: false,
			message: 'Failed to fetch request details',
			error: process.env.NODE_ENV === 'development' ? err.message : 'Server error',
		});
	}
};
