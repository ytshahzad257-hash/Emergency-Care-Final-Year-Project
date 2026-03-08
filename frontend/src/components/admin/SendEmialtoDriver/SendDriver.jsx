// import React from "react";
// import Nav from "../../Navbar/Nav";
// import Header from "../header/Header";
// import circleImage from "../../../image/circkadsfaszd.png";
// import Footer from "../../footer/Footer";
// import { useLocation } from "react-router-dom";

// export default function SendDriver() {
// 	const location = useLocation();
// 	const driver = location.state;
// 	console.log("dir", driver);
// 	async function sandAddressToDriver() {
// 		const mapsLink = `https://www.google.com/maps?q=${driver.latitude},${driver.longitude}`;
// 		const emial = driver.emial;
// 		try {
// 			const response = await fetch("http://localhost:5000/sendDriverEmail", {
// 				method: "POST",
// 				headers: {
// 					"Content-Type": "application/json",
// 				},
// 				body: JSON.stringify(driver),
// 			});
// 			const data = await response.json();
// 			console.log("Data from the server:", data);
// 		} catch (error) {
// 			console.error("Error sending data to the server:", error);
// 		}
// 	}
// 	return (
// 		<div>
// 			<Nav />
// 			<Header
// 				title="Successfully"
// 				para="A centralized dashboard for admins and responders to manage emergency requests efficiently. It allows viewing incoming requests, verifying details, assigning ambulances, tracking statuses, and maintaining request history and reports. Users receive real-time notifications on ambulance status updates."
// 			/>
// 			<div className="send-driver">
// 				<div className="send-driver-main">
// 					<img src={circleImage} alt="" />
// 					<h1>You Assign Ambulance Sucessfully</h1>
// 					<button onClick={sandAddressToDriver}> Send Adddres driver </button>
// 				</div>
// 			</div>
// 			<Footer />
// 		</div>
// 	);
// }
import React from "react";
import Nav from "../../Navbar/Nav";
import Header from "../header/Header";
import circleImage from "../../../image/circkadsfaszd.png";
import Footer from "../../footer/Footer";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function SendDriver() {
	const location = useLocation();
	const { email, ...accident } = location.state || {};
	console.log(email, accident);
	console.log("Received data:", { email, accident });

	async function sendAddressToDriver() {
		if (!accident?.latitude || !accident?.longitude || !email) {
			console.error("Missing required data");
			alert("Missing location information or driver email");
			return;
		}

		const mapsLink = `https://www.google.com/maps?q=${accident.latitude},${accident.longitude}`;

		try {
			const response = await axios.post(
				"http://localhost:5000/sendaddresstodriver",
				{
					whatsapp : accident?.contact,
					location : accident.locationName,
					email: email,
					addresslink: mapsLink,
				}
			);

			if (response.data.success) {
				alert("Location sent to driver successfully!");
			} else {
				alert(
					"Failed to send location: " +
						(response.data.message || "Unknown error")
				);
			}
		} catch (error) {
			console.error("Error sending data:", error);
			alert("Failed to send location. Please check console for details.");
		}
	}

	return (
		<div>
			<Nav />
			<Header
				title="Successfully Assigned"
				para="A centralized dashboard for admins and responders to manage emergency requests efficiently."
			/>
			<div className="send-driver">
				<div className="send-driver-main">
					<img src={circleImage} alt="Success indicator" />
					<h1>You Assigned Ambulance Successfully</h1>
					<button onClick={sendAddressToDriver}>Send Address to Driver</button>
				</div>
			</div>
			{/* <Footer /> */}
		</div>
	);
}
