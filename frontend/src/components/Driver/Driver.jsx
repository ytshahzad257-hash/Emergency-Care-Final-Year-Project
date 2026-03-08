import React, { useEffect, useState } from "react";
import axios from "axios";
import Nav from "../Navbar/Nav";
import "./driver.css";
import Footer from "../footer/Footer";
export default function Driver() {
	const [userState, setUserState] = useState("Available");
	const [driverData, setDriverData] = useState(null); // State for driver data

	useEffect(() => {
		const fetchDriverData = async () => {
			const id = localStorage.getItem("_id");

			if (!id) {
				console.error("No driver ID found in localStorage");
				return;
			}

			try {
				const response = await axios.get(
					`http://localhost:5000/getOneDriver/${id}`
				);
				if (response.status === 200) {
					setDriverData(response.data);
				} else {
					console.error("Failed to fetch driver data");
				}
			} catch (error) {
				console.error("Error fetching driver data:", error);
			}
		};

		fetchDriverData();
	}, []);
	function handleOnclickState(state) {
		console.log("sdf");
		const id = localStorage.getItem("_id"); // Get driver ID from localStorage
		console.log(state);
		if (!id) {
			console.error("No driver ID found in localStorage");
			return;
		}

		setUserState(state); // Update local state immediately

		// Send API request to update state in backend
		axios
			.patch(`http://localhost:5000/updatadrivers/${id}/state`, { userState })
			.then((response) => {
				alert("Driver state updated:", response.data);
				window.location.reload();
			})
			.catch((error) => {
				console.error("Error updating driver state:", error);
			});
	}

	return (
		<div>
			{/* <Nav /> */}
			<div className="driver-main">
				<div className="diverstate">
					<h2>Driver Detials</h2>
					<div className="userState">
						<div className="">
							<h2>Driver Status</h2>
							<select
								value={driverData?.state || "available"}
								onChange={(e) => handleOnclickState(e.target.value)}>
								<option value="available">Available</option>
								<option value="unavailable">Not Available</option>
								<option value="onway">On Trip</option>
							</select>
						</div>
					</div>
				</div>
				<div className="driver-content">
					<div className="driver-image-div">
						<img
							src={`http://localhost:5000/uploads/${driverData?.image}`}
							alt=""
						/>
					</div>
					<div className="drivers-infor">
						<div className="driver-name">
							<h2>Driver Name</h2>
							<h3>{driverData?.name}</h3>
						</div>
						<div className="driver-name">
							<h2>Driver contact</h2>
							<h3>{driverData?.contact}</h3>
						</div>
						<div className="driver-name">
							<h2>Driver Address</h2>
							<h3>{driverData?.cityName}</h3>
						</div>
					</div>
				</div>
			</div>
			<Footer />
		</div>
	);
}
