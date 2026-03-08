import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from "../../Navbar/Nav";
import Footer from "../../footer/Footer";
import "./AllDriver.css"; // Import external CSS file

export default function AllDriver() {
	const [drivers, setDrivers] = useState([]);
	const navigate = useNavigate();

	// Fetch drivers from API
	useEffect(() => {
		const fetchDrivers = async () => {
			try {
				const response = await axios.get("http://localhost:5000/alldrivers");
				setDrivers(response.data);
			} catch (error) {
				console.error("Error fetching drivers:", error);
			}
		};
		fetchDrivers();
	}, []);

	// Function to delete driver
	const handleDelete = async (id) => {
		if (window.confirm("Are you sure you want to delete this driver?")) {
			try {
				await axios.delete(`http://localhost:5000/deletedrivers/${id}`);
				setDrivers(drivers.filter((driver) => driver._id !== id));
			} catch (error) {
				console.error("Error deleting driver:", error);
			}
		}
	};

	// Function to update driver (Navigate to update page)
	const handleUpdate = (driver) => {
		navigate(`/updataDriver/${driver._id}`, { state: { driver } });
	};

	// Function to generate random CSS background colors

	return (
		<div>
			{/* <Nav /> */}
			<div className="alld-container">
				<h1 className="alld-title">All Drivers</h1>
				<div className="alld-drivers-grid">
					{drivers.map((driver) => (
						<div key={driver._id} className="alld-driver-card">
							<img
								src={
									driver.image
										? `http://localhost:5000/uploads/${driver.image}`
										: "https://via.placeholder.com/150"
								}
								alt={driver.name}
								className="alld-driver-image"
							/>
							<div className="sdafasd">
								<h2 className="alld-driver-name">{driver.name}</h2>
								<p className="alld-driver-info">📞 {driver.contact}</p>
							</div>
							<p className="alld-driver-info-dadd">📍 {driver.cityName}</p>
							<div className="alld-button-group">
								<button
									className="alld-update-btn"
									onClick={() => handleUpdate(driver)}>
									Update
								</button>
								<button
									className="alld-delete-btn"
									onClick={() => handleDelete(driver._id)}>
									Delete
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
			{/* <Footer /> */}
		</div>
	);
}
