import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ReactDOMServer from "react-dom/server"; // ✅ Import ReactDOMServer
import L from "leaflet"; // ✅ Import Leaflet
import Nav from "../../Navbar/Nav";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import Header from "../header/Header";
import Footer from "../../footer/Footer";
import "./view.css";

// SVG Icon Component
const SvgIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="32"
		color="red"
		height="32"
		viewBox="0 0 1200 1200">
		<path
			fill="currentColor"
			d="M600 0C350.178 0 147.656 202.521 147.656 452.344c0 83.547 16.353 169.837 63.281 232.031L600 1200l389.062-515.625c42.625-56.49 63.281-156.356 63.281-232.031C1052.344 202.521 849.822 0 600 0m0 261.987c105.116 0 190.356 85.241 190.356 190.356C790.356 557.46 705.116 642.7 600 642.7s-190.356-85.24-190.356-190.356S494.884 261.987 600 261.987"
		/>
	</svg>
);

// Convert SVG to a string
const svgString = ReactDOMServer.renderToStaticMarkup(<SvgIcon />);

// Custom Icon for Marker
// Custom Icon for Marker (No Background, No Border)
const customIcon = L.divIcon({
	className: "custom-icon",
	html: `<div>${svgString}</div>`,
	iconSize: [24, 24],
	iconAnchor: [12, 24],
});

export default function ViewDetails() {
	const location = useLocation();
	const navigate = useNavigate(); // ✅ Fixed function name
	const patientdata = location.state;
	console.log(patientdata);
	if (!patientdata) {
		return <p>No data available</p>;
	}

	// Default position [latitude, longitude]

	const handleSendToDriver = () => {
		navigate("/AvailableDriver", { state: patientdata }); // ✅ navigate now works correctly
		console.log("Sending data to driver:", patientdata);
	};

	return (
		<div>
			<Nav />
			<Header
				title={"Reviewing Request"}
				para="A centralized dashboard for admins and responders to manage emergency requests efficiently. It allows viewing incoming requests, verifying details, assigning ambulances, tracking statuses, and maintaining request history and reports. Users receive real-time notifications on ambulance status updates."
			/>
			<div className="viewdetials-main">
				<div className="form-cont">
					<div className="view-details">
						<label>Email</label>
						<p>{patientdata.email}</p>
					</div>
					<div className="view-details">
						<label>Contact Number:</label>
						<p>{patientdata.contact}</p>
					</div>
					<div className="view-details">
						<label>Emergency Type:</label>
						<p>{patientdata.emergencyType}</p>
					</div>
					<div className="view-details">
						<label>Location:</label>
						<MapContainer
							center={[patientdata.latitude, patientdata.longitude]}
							zoom={13}
							style={{ height: "300px", width: "100%" }}>
							<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
							<Marker
								position={[patientdata.latitude, patientdata.longitude]}
								icon={customIcon}
							/>
						</MapContainer>
					</div>
					{patientdata.photo && (
						<div className="view-details">
							<label>Photo:</label>
							<img
								src={patientdata.photo}
								alt="Uploaded"
								className="uploaded-image"
							/>
						</div>
					)}
					<button
						onClick={handleSendToDriver} // ✅ Now correctly calls the function
						className="submit-button-from">
						Assign To Driver
					</button>
				</div>
			</div>
			{/* <Footer /> */}
		</div>
	);
}
