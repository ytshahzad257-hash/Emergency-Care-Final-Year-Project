import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Nav from "../../Navbar/Nav";
import Footer from "../../footer/Footer";
import Header from "../header/Header";
import "./avb.css";
import axios from "axios";

export default function AvailableDriver() {
	const navigate = useNavigate(); // ✅ Correct usage of useNavigate inside a component
	const [drivers, setDrivers] = useState([]);
	const location = useLocation();
	const accident = location.state;
	console.log("accident : ", accident);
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
	function handleNavigate(driver) {
		console.log("driver ", driver);
		alert(driver.email);
		navigate("/sendDriverEmail", {
			state: {
				...accident, // Spread all driver properties
				email: driver.email, // Explicitly include email
			},
		}); // ✅ Navigate to the correct route
	}

	return (
		<div>
			<Nav />
			<Header
				title={"Assign Ambulance"}
				para={
					"A centralized dashboard for admins and responders to manage emergency requests efficiently. It allows viewing incoming requests, verifying details, assigning ambulances, tracking statuses, and maintaining request history and reports. Users receive real-time notifications on ambulance status updates."
				}
			/>
			<div className="driver-main-div">
				<h1>Ambulance Driver</h1>
				<div className="driver-cards-content">
					{drivers.map((driver, index) => (
						<div className="driver-card" key={index}>
							<div className="driver-info">
								<div className="driver-image">
									<img
										src={
											driver.image
												? `http://localhost:5000/uploads/${driver.image}`
												: "https://via.placeholder.com/150"
										}
										alt="Driver"
									/>
								</div>
								<div className="driver-contact">
									<h4>Driver Name</h4>
									<p>{driver.name}</p>
								</div>
							</div>

							<div className="driver-location">
								<h4>Location</h4>
								<p>{driver.cityName.slice(0, 20)} ....</p>
							</div>

							<div className="driver-action">
								<h2>Action</h2>
								<button onClick={() => handleNavigate(driver)}>
									{driver.state}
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
