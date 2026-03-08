import React, { useState, useEffect } from "react";
import {
	MapContainer,
	TileLayer,
	Marker,
	useMapEvents,
	useMap,
} from "react-leaflet";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";
import "./creat.css";
import axios from "axios";

const SvgIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="32"
		height="32"
		viewBox="0 0 1200 1200">
		<path
			fill="currentColor"
			d="M600 0C350.178 0 147.656 202.521 147.656 452.344c0 83.547 16.353 169.837 63.281 232.031L600 1200l389.062-515.625c42.625-56.49 63.281-156.356 63.281-232.031C1052.344 202.521 849.822 0 600 0m0 261.987c105.116 0 190.356 85.241 190.356 190.356C790.356 557.46 705.116 642.7 600 642.7s-190.356-85.24-190.356-190.356S494.884 261.987 600 261.987"
		/>
	</svg>
);

const svgString = ReactDOMServer.renderToStaticMarkup(<SvgIcon />);
const customIcon = L.divIcon({
	className: "custom-icon",
	html: `<div>${svgString}</div>`,
	iconSize: [32, 32],
	iconAnchor: [16, 32],
});

// Component to handle user clicks and update position
const LocationMarker = ({ setPosition, fetchPlaceName }) => {
	const map = useMap();

	useMapEvents({
		click(e) {
			const { lat, lng } = e.latlng;
			setPosition([lat, lng]);
			fetchPlaceName(lat, lng);
			map.setView([lat, lng], map.getZoom());
		},
	});

	return null;
};

const CreateDriver = () => {
	const [position, setPosition] = useState(null);
	const [showMenu, setShowMenu] = useState(false);
	const menuTimeoutRef = React.useRef(null);
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		name: "",
		image: null,
		contact: "",
		location: "",
		cordinates: [position],
		// Add longitude field
	});
	const [errors, setErrors] = useState({});

	const validateEmail = (email) => {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	};

	const validatePassword = (password) => password.length >= 7;

	const fetchPlaceName = async (lat, lon) => {
		try {
			const response = await fetch(
				`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
			);
			const data = await response.json();
			if (data.display_name) {
				setFormData((prev) => ({ ...prev, location: data.display_name }));
			}
		} catch (error) {
			console.error("Error fetching location name:", error);
		}
	};

	useEffect(() => {
		if (position) {
			setFormData((prev) => ({
				...prev,
				cordinates: [position[1], position[0]], // [lng, lat] format
			}));
		}
	}, [position]);
	useEffect(() => {
		if (!navigator.geolocation) {
			console.error("Geolocation is not supported by your browser");
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(pos) => {
				const newPos = [pos.coords.latitude, pos.coords.longitude];
				setPosition(newPos);
				fetchPlaceName(pos.coords.latitude, pos.coords.longitude);
			},
			(err) => {
				console.error("Error getting location:", err);
			}
		);
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });

		// Validation
		if (name === "email") {
			setErrors((prev) => ({
				...prev,
				email: validateEmail(value) ? "" : "Invalid email format",
			}));
		} else if (name === "password") {
			setErrors((prev) => ({
				...prev,
				password: validatePassword(value)
					? ""
					: "Password must be at least 7 characters",
			}));
		}
	};

	const handleImageChange = (e) => {
		setFormData({ ...formData, image: e.target.files[0] });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		// Check for validation errors
		if (
			!validateEmail(formData.email) ||
			!validatePassword(formData.password)
		) {
			alert("Please fix errors before submitting.");
			return;
		}
		console.log(formData);
		// Create FormData object to send the file
		const formDataToSend = new FormData();
		formDataToSend.append("email", formData.email);
		formDataToSend.append("password", formData.password);
		formDataToSend.append("name", formData.name);
		formDataToSend.append("contact", formData.contact);
		formDataToSend.append("location", formData.location);
		formDataToSend.append("cordinates", JSON.stringify(formData.cordinates)); // Ensure coordinates are a string
		if (formData.image) {
			formDataToSend.append("image", formData.image); // Append file
		} else {
			alert("Please select an image before submitting.");
			return;
		}

		try {
			const response = await axios.post(
				"http://localhost:5000/createdriver",
				formDataToSend,
				{
					headers: {
						"Content-Type": "multipart/form-data",
					},
				}
			);

			console.log("Response Data:", response.data); // Debugging

			if (response.status === 201) {
				alert("Driver Created Successfully");
			} else if (response.data.message === "Email already in use") {
				alert("This Driver Gmail is Already in use. Please try again.");
			}
		} catch (error) {
			if (error.response) {
				// Server responded with a status outside 2xx
				console.error("Error Response Data:", error.response.data);
				if (error.response.status === 400) {
					alert("This Driver Gmail is Already in use. Please try again.");
				} else {
					alert("Driver Creation Failed: " + error.response.data.message);
				}
			} else if (error.request) {
				// No response received
				console.error("No response received:", error.request);
				alert("Server not responding. Please try again.");
			} else {
				// Some other error
				console.error("Error:", error.message);
				alert("An unexpected error occurred.");
			}
		}
	};

	return (
		<div className="container sdfwe">
			<h2 className="title">Create Driver Profile</h2>
			
			{/* Hover Dropdown Menu */}
			<div 
				className="hover-menu-container"
				onMouseEnter={() => {
					if (menuTimeoutRef.current) {
						clearTimeout(menuTimeoutRef.current);
					}
					setShowMenu(true);
				}}
				onMouseLeave={() => {
					menuTimeoutRef.current = setTimeout(() => {
						setShowMenu(false);
					}, 500);
				}}
				style={{
					position: 'relative',
					display: 'inline-block',
					marginBottom: '20px',
					cursor: 'pointer'
				}}
			>
				<button
					type="button"
					style={{
						padding: '10px 20px',
						backgroundColor: '#007bff',
						color: 'white',
						border: 'none',
						borderRadius: '5px',
						fontSize: '16px',
						fontWeight: 'bold',
						display: 'flex',
						alignItems: 'center',
						gap: '8px',
						transition: 'all 0.3s ease'
					}}
				>
					Menu
					<span style={{ fontSize: '12px' }}>▼</span>
				</button>

				{/* Dropdown Menu - Shows on Hover */}
				{showMenu && (
					<div
						style={{
							position: 'absolute',
							top: '100%',
							left: '0',
							backgroundColor: 'white',
							border: '1px solid #ddd',
							borderRadius: '5px',
							boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
							minWidth: '200px',
							zIndex: 1000,
							marginTop: '5px',
							animation: 'slideDown 0.2s ease-out'
						}}
					>
						<ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
							<li>
								<a href="#" style={{
									display: 'block',
									padding: '12px 16px',
									color: '#333',
									textDecoration: 'none',
									borderBottom: '1px solid #f0f0f0',
									transition: 'background-color 0.2s'
								}}
								onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
								onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
								>
									📋 View All Drivers
								</a>
							</li>
							<li>
								<a href="#" style={{
									display: 'block',
									padding: '12px 16px',
									color: '#333',
									textDecoration: 'none',
									borderBottom: '1px solid #f0f0f0',
									transition: 'background-color 0.2s'
								}}
								onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
								onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
								>
									✏️ Edit Driver
								</a>
							</li>
							<li>
								<a href="#" style={{
									display: 'block',
									padding: '12px 16px',
									color: '#333',
									textDecoration: 'none',
									borderBottom: '1px solid #f0f0f0',
									transition: 'background-color 0.2s'
								}}
								onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
								onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
								>
									🗑️ Delete Driver
								</a>
							</li>
							<li>
								<a href="#" style={{
									display: 'block',
									padding: '12px 16px',
									color: '#333',
									textDecoration: 'none',
									transition: 'background-color 0.2s'
								}}
								onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
								onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
								>
									⚙️ Settings
								</a>
							</li>
						</ul>
					</div>
				)}
			</div>

			<form onSubmit={handleSubmit}>
				<div>
					<label>Name:</label>
					<input
						type="text"
						name="name"
						value={formData.name}
						onChange={handleChange}
						className="input"
						required
					/>
				</div>

				<div>
					<label>Email:</label>
					<input
						type="email"
						name="email"
						value={formData.email}
						onChange={handleChange}
						className="input"
						required
					/>
					{errors.email && <p className="error">{errors.email}</p>}
				</div>

				<div>
					<label>Password:</label>
					<input
						type="password"
						name="password"
						value={formData.password}
						onChange={handleChange}
						className="input"
						required
					/>
					{errors.password && <p className="error">{errors.password}</p>}
				</div>

				<div>
					<label>Image:</label>
					<input
						type="file"
						accept="image/*"
						onChange={handleImageChange}
						className="input"
						required
					/>
				</div>

				<div>
					<label>Contact No:</label>
					<input
						type="tel"
						name="contact"
						value={formData.contact}
						onChange={handleChange}
						className="input"
						required
					/>
				</div>

				<div>
					<label>City/Location:</label>
					<input
						type="text"
						name="location"
						value={formData.location}
						onChange={handleChange}
						className="input"
						required
					/>
				</div>

				<div>
					<label>Current Location:</label>
					{position && (
						<MapContainer
							center={position}
							zoom={13}
							style={{ height: "300px", width: "100%" }}>
							<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
							<Marker position={position} icon={customIcon} />
							<LocationMarker
								setPosition={setPosition}
								fetchPlaceName={fetchPlaceName}
							/>
						</MapContainer>
					)}
				</div>

				<button type="submit" className="button">
					Submit
				</button>
			</form>
		</div>
	);
};

export default CreateDriver;
