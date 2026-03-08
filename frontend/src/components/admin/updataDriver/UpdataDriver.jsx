// import React, { useState, useEffect } from "react";
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import L from "leaflet";
// import ReactDOMServer from "react-dom/server";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./updata.css";
// import Nav from "../../Navbar/Nav";
// import Footer from "../../footer/Footer";

// const SvgIcon = () => (
// 	<svg
// 		xmlns="http://www.w3.org/2000/svg"
// 		width="32"
// 		height="32"
// 		viewBox="0 0 1200 1200">
// 		<path
// 			fill="currentColor"
// 			d="M600 0C350.178 0 147.656 202.521 147.656 452.344c0 83.547 16.353 169.837 63.281 232.031L600 1200l389.062-515.625c42.625-56.49 63.281-156.356 63.281-232.031C1052.344 202.521 849.822 0 600 0m0 261.987c105.116 0 190.356 85.241 190.356 190.356C790.356 557.46 705.116 642.7 600 642.7s-190.356-85.24-190.356-190.356S494.884 261.987 600 261.987"
// 		/>
// 	</svg>
// );

// const svgString = ReactDOMServer.renderToStaticMarkup(<SvgIcon />);
// const customIcon = L.divIcon({
// 	className: "custom-icon",
// 	html: `<div>${svgString}</div>`,
// 	iconSize: [32, 32],
// 	iconAnchor: [16, 32],
// });

// const LocationMarker = ({ setPosition }) => {
// 	useMapEvents({
// 		click(e) {
// 			const { lat, lng } = e.latlng;
// 			setPosition([lat, lng]);
// 		},
// 	});
// 	return null;
// };

// const UpdataDriver = () => {
// 	const location = useLocation();
// 	const navigate = useNavigate();
// 	const driver = location.state?.driver;
// 	const [position, setPosition] = useState(null);
// 	const [formData, setFormData] = useState({
// 		email: "",
// 		name: "",
// 		contact: "",
// 		location: "",
// 		state: "active",
// 	});
// 	const [imagePreview, setImagePreview] = useState(null);
// 	const [selectedFile, setSelectedFile] = useState(null);
// 	console.log(driver);
// 	useEffect(() => {
// 		if (driver) {
// 			// Initialize form with driver data
// 			setFormData({
// 				email: driver?.email || "",
// 				name: driver.name || "",
// 				contact: driver.contact || "",
// 				location: driver.cityName || "",
// 			});

// 			// Set position if coordinates exist
// 			if (driver.coordinates && driver.coordinates.length === 2) {
// 				setPosition([driver.coordinates[1], driver.coordinates[0]]);
// 			}

// 			// Set image preview if image exists
// 			if (driver.image) {
// 				setImagePreview(`http://localhost:5000/uploads/${driver.image}`);
// 			}
// 		}
// 	}, [driver]);

// 	const handleChange = (e) => {
// 		const { name, value } = e.target;
// 		setFormData({ ...formData, [name]: value });
// 	};

// 	const handleImageChange = (e) => {
// 		const file = e.target.files[0];
// 		if (file) {
// 			setSelectedFile(file);
// 			const reader = new FileReader();
// 			reader.onloadend = () => {
// 				setImagePreview(reader.result);
// 			};
// 			reader.readAsDataURL(file);
// 		}
// 	};

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();

// 		const formDataToSend = new FormData();
// 		formDataToSend.append("name", formData.name);
// 		formDataToSend.append("email", formData.email);
// 		formDataToSend.append("contact", formData.contact);
// 		formDataToSend.append("location", formData.location);
// 		formDataToSend.append("state", formData.state);

// 		if (position) {
// 			formDataToSend.append(
// 				"cordinates",
// 				JSON.stringify([position[1], position[0]])
// 			);
// 		}

// 		if (selectedFile) {
// 			formDataToSend.append("image", selectedFile);
// 		}

// 		try {
// 			const response = await axios.put(
// 				`http://localhost:5000/updatadrivers/${driver._id}`,
// 				formDataToSend,
// 				{
// 					headers: {
// 						"Content-Type": "multipart/form-data",
// 					},
// 				}
// 			);

// 			if (response.status === 200) {
// 				alert("Driver updated successfully!");
// 				navigate("/alldrivers"); // Redirect to drivers list
// 			}
// 		} catch (error) {
// 			console.error("Update error:", error);
// 			alert(error.response?.data?.message || "Failed to update driver");
// 		}
// 	};

// 	if (!driver) {
// 		return <div>Loading driver data...</div>;
// 	}

// 	return (
// 		<div>
// 			<Nav />
// 			<div className="container update-form">
// 				<h2>Update Driver Profile</h2>
// 				<form onSubmit={handleSubmit}>
// 					<div className="form-group">
// 						<label>Name:</label>
// 						<input
// 							type="text"
// 							name="name"
// 							value={formData.name}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Email:</label>
// 						<input
// 							type="email"
// 							name="email"
// 							value={formData.email}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Contact:</label>
// 						<input
// 							type="tel"
// 							name="contact"
// 							value={formData.contact}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Location:</label>
// 						<input
// 							type="text"
// 							name="location"
// 							value={formData.location}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Profile Image:</label>
// 						{imagePreview && (
// 							<img
// 								src={imagePreview}
// 								alt="Current"
// 								style={{
// 									width: "100px",
// 									display: "block",
// 									marginBottom: "10px",
// 								}}
// 							/>
// 						)}
// 						<input type="file" accept="image/*" onChange={handleImageChange} />
// 					</div>

// 					<div className="form-group">
// 						<label>Current Location (click map to update):</label>
// 						{position && (
// 							<MapContainer
// 								center={position}
// 								zoom={13}
// 								style={{ height: "300px", width: "100%" }}>
// 								<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
// 								<Marker position={position} icon={customIcon} />
// 								<LocationMarker setPosition={setPosition} />
// 							</MapContainer>
// 						)}
// 					</div>

// 					<button type="submit" className="submit-btn">
// 						Update Driver
// 					</button>
// 				</form>
// 			</div>
// 			<Footer />
// 		</div>
// 	);
// };

// export default UpdataDriver;

// import React, { useState, useEffect } from "react";
// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
// import L from "leaflet";
// import ReactDOMServer from "react-dom/server";
// import axios from "axios";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./updata.css";
// import Nav from "../../Navbar/Nav";
// import Footer from "../../footer/Footer";

// const SvgIcon = () => (
// 	<svg
// 		xmlns="http://www.w3.org/2000/svg"
// 		width="32"
// 		height="32"
// 		viewBox="0 0 1200 1200">
// 		<path
// 			fill="currentColor"
// 			d="M600 0C350.178 0 147.656 202.521 147.656 452.344c0 83.547 16.353 169.837 63.281 232.031L600 1200l389.062-515.625c42.625-56.49 63.281-156.356 63.281-232.031C1052.344 202.521 849.822 0 600 0m0 261.987c105.116 0 190.356 85.241 190.356 190.356C790.356 557.46 705.116 642.7 600 642.7s-190.356-85.24-190.356-190.356S494.884 261.987 600 261.987"
// 		/>
// 	</svg>
// );

// const svgString = ReactDOMServer.renderToStaticMarkup(<SvgIcon />);
// const customIcon = L.divIcon({
// 	className: "custom-icon",
// 	html: `<div>${svgString}</div>`,
// 	iconSize: [32, 32],
// 	iconAnchor: [16, 32],
// });

// const LocationMarker = ({ setPosition, setCity }) => {
// 	useMapEvents({
// 		click(e) {
// 			const { lat, lng } = e.latlng;
// 			setPosition([lat, lng]);
// 			fetchCityName(lat, lng, setCity);
// 		},
// 	});
// 	return null;
// };

// // Function to fetch city name using Reverse Geocoding (OpenStreetMap)
// const fetchCityName = async (lat, lng, setCity) => {
// 	try {
// 		const response = await axios.get(
// 			`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
// 		);
// 		const city =
// 			response.data.address?.city ||
// 			response.data.address?.town ||
// 			"Unknown City";
// 		setCity(city);
// 	} catch (error) {
// 		console.error("Error fetching city name:", error);
// 		setCity("Unknown City");
// 	}
// };

// const UpdataDriver = () => {
// 	const location = useLocation();
// 	const navigate = useNavigate();
// 	const driver = location.state?.driver;

// 	const [position, setPosition] = useState(null);
// 	const [cityName, setCityName] = useState(""); // City name fetched from coordinates
// 	const [prevCityName, setPrevCityName] = useState(""); // Previous city name from database
// 	const [formData, setFormData] = useState({
// 		email: "",
// 		name: "",
// 		contact: "",
// 		location: "",
// 		state: "active",
// 	});
// 	const [imagePreview, setImagePreview] = useState(null);
// 	const [selectedFile, setSelectedFile] = useState(null);

// 	useEffect(() => {
// 		if (driver) {
// 			setFormData({
// 				email: driver.email || "",
// 				name: driver.name || "",
// 				contact: driver.contact || "",
// 				location: driver.cityName || "",
// 			});

// 			setPrevCityName(driver.cityName || "Unknown"); // Store previous city name

// 			if (driver.coordinates && driver.coordinates.length === 2) {
// 				const [lng, lat] = driver.coordinates;
// 				setPosition([lat, lng]);
// 				fetchCityName(lat, lng, setCityName); // Fetch current city name
// 			}

// 			if (driver.image) {
// 				setImagePreview(`http://localhost:5000/uploads/${driver.image}`);
// 			}
// 		}
// 	}, [driver]);

// 	const handleChange = (e) => {
// 		const { name, value } = e.target;
// 		setFormData({ ...formData, [name]: value });
// 	};

// 	const handleImageChange = (e) => {
// 		const file = e.target.files[0];
// 		if (file) {
// 			setSelectedFile(file);
// 			const reader = new FileReader();
// 			reader.onloadend = () => setImagePreview(reader.result);
// 			reader.readAsDataURL(file);
// 		}
// 	};

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();

// 		const formDataToSend = new FormData();
// 		formDataToSend.append("name", formData.name);
// 		formDataToSend.append("email", formData.email);
// 		formDataToSend.append("contact", formData.contact);
// 		formDataToSend.append("location", cityName);
// 		formDataToSend.append("state", formData.state);

// 		if (position) {
// 			formDataToSend.append(
// 				"coordinates",
// 				JSON.stringify([position[1], position[0]])
// 			);
// 		}

// 		if (selectedFile) {
// 			formDataToSend.append("image", selectedFile);
// 		}

// 		try {
// 			const response = await axios.put(
// 				`http://localhost:5000/updatadrivers/${driver._id}`,
// 				formDataToSend,
// 				{
// 					headers: { "Content-Type": "multipart/form-data" },
// 				}
// 			);

// 			if (response.status === 200) {
// 				alert("Driver updated successfully!");
// 				navigate("/alldrivers");
// 			}
// 		} catch (error) {
// 			console.error("Update error:", error);
// 			alert(error.response?.data?.message || "Failed to update driver");
// 		}
// 	};

// 	if (!driver) {
// 		return <div>Loading driver data...</div>;
// 	}

// 	return (
// 		<div>
// 			<Nav />
// 			<div className="container update-form">
// 				<h2>Update Driver Profile</h2>
// 				<form onSubmit={handleSubmit}>
// 					<div className="form-group">
// 						<label>Name:</label>
// 						<input
// 							type="text"
// 							name="name"
// 							value={formData.name}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Email:</label>
// 						<input
// 							type="email"
// 							name="email"
// 							value={formData.email}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Contact:</label>
// 						<input
// 							type="tel"
// 							name="contact"
// 							value={formData.contact}
// 							onChange={handleChange}
// 							required
// 						/>
// 					</div>

// 					<div className="form-group">
// 						<label>Previous Location: {prevCityName}</label>
// 					</div>

// 					<div className="form-group">
// 						<label>New Location: {cityName || "Select on map"}</label>
// 					</div>

// 					<div className="form-group">
// 						{imagePreview && (
// 							<img
// 								src={imagePreview}
// 								alt="Profile"
// 								style={{ width: "100px" }}
// 							/>
// 						)}
// 						<input type="file" accept="image/*" onChange={handleImageChange} />
// 					</div>

// 					<div className="form-group">
// 						<label>Current Location (click map to update):</label>
// 						{position && (
// 							<MapContainer
// 								center={position}
// 								zoom={13}
// 								style={{ height: "300px", width: "100%" }}>
// 								<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
// 								<Marker position={position} icon={customIcon} />
// 								<LocationMarker setPosition={setPosition} />
// 							</MapContainer>
// 						)}
// 					</div>

// 					<button type="submit">Update Driver</button>
// 				</form>
// 			</div>
// 			<Footer />
// 		</div>
// 	);
// };

// export default UpdataDriver;

import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./updata.css";
import Nav from "../../Navbar/Nav";
import Footer from "../../footer/Footer";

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

const UpdataDriver = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const driver = location.state?.driver;

	const [position, setPosition] = useState(null);
	const [cityName, setCityName] = useState("");
	const [prevCityName, setPrevCityName] = useState("");
	const [formData, setFormData] = useState({
		email: "",
		name: "",
		contact: "",
		location: "",
		state: "active",
	});
	const [imagePreview, setImagePreview] = useState(null);
	const [selectedFile, setSelectedFile] = useState(null);

	const fetchCityName = async (lat, lng) => {
		try {
			const response = await axios.get(
				`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
			);
			const city =
				response.data.address?.city ||
				response.data.address?.town ||
				"Unknown City";
			setCityName(city);
			setFormData((prev) => ({ ...prev, location: city }));
		} catch (error) {
			console.error("Error fetching city name:", error);
			setCityName("Unknown City");
		}
	};

	const LocationMarker = ({ setPosition }) => {
		useMapEvents({
			click(e) {
				const { lat, lng } = e.latlng;
				setPosition([lat, lng]);
				fetchCityName(lat, lng);
			},
		});
		return null;
	};

	useEffect(() => {
		if (driver) {
			setFormData({
				email: driver.email || "",
				name: driver.name || "",
				contact: driver.contact || "",
				location: driver.cityName || "",
				state: driver.state || "active",
			});

			setPrevCityName(driver.cityName || "Unknown");

			if (driver.coordinates && driver.coordinates.length === 2) {
				const [lng, lat] = driver.coordinates;
				setPosition([lat, lng]);
				fetchCityName(lat, lng);
			}

			if (driver.image) {
				setImagePreview(`http://localhost:5000/uploads/${driver.image}`);
			}
		}
	}, [driver]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({ ...formData, [name]: value });
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setSelectedFile(file);
			const reader = new FileReader();
			reader.onloadend = () => setImagePreview(reader.result);
			reader.readAsDataURL(file);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const formDataToSend = new FormData();
		formDataToSend.append("name", formData.name);
		formDataToSend.append("email", formData.email);
		formDataToSend.append("contact", formData.contact);
		formDataToSend.append("location", cityName);
		formDataToSend.append("state", formData.state);

		if (position) {
			formDataToSend.append(
				"coordinates",
				JSON.stringify([position[1], position[0]])
			);
		}

		if (selectedFile) {
			formDataToSend.append("image", selectedFile);
		}

		try {
			const response = await axios.put(
				`http://localhost:5000/updatadrivers/${driver._id}`,
				formDataToSend,
				{
					headers: { "Content-Type": "multipart/form-data" },
				}
			);

			if (response.status === 200) {
				alert("Driver updated successfully!");
				navigate("/alldrivers");
			}
		} catch (error) {
			console.error("Update error:", error);
			alert(error.response?.data?.message || "Failed to update driver");
		}
	};

	if (!driver) {
		return <div>Loading driver data...</div>;
	}

	return (
		<div>
			<Nav />
			<div className="container update-form">
				<h2>Update Driver Profile</h2>
				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label>Name:</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="form-group">
						<label>Email:</label>
						<input
							type="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="form-group">
						<label>Contact:</label>
						<input
							type="tel"
							name="contact"
							value={formData.contact}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="form-group">
						<label>State:</label>
						<select
							name="state"
							value={formData.state}
							onChange={handleChange}
							required>
							<option value="active">Active</option>
							<option value="inactive">Inactive</option>
							<option value="on_leave">On Leave</option>
						</select>
					</div>

					<div className="form-group">
						<label>Previous Location: {prevCityName}</label>
					</div>

					<div className="form-group">
						<label>New Location: {cityName || "Select on map"}</label>
					</div>

					<div className="form-group">
						<label>Profile Image:</label>
						{imagePreview && (
							<img
								src={imagePreview}
								alt="Profile"
								style={{ width: "100px", marginBottom: "10px" }}
							/>
						)}
						<input type="file" accept="image/*" onChange={handleImageChange} />
					</div>

					<div className="form-group">
						<label>Current Location (click map to update):</label>
						{position && (
							<MapContainer
								center={position}
								zoom={13}
								style={{ height: "300px", width: "100%" }}>
								<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
								<Marker position={position} icon={customIcon} />
								<LocationMarker setPosition={setPosition} />
							</MapContainer>
						)}
					</div>

					<button type="submit" className="submit-btn">
						Update Driver
					</button>
				</form>
			</div>
			{/* <Footer /> */}
		</div>
	);
};

export default UpdataDriver;
