import React, { useEffect, useState } from "react";
import Nav from "../../Navbar/Nav";
import iamge from "../../../image/112312.png";
import Footer from "../../footer/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../header/Header";
import "./req.css";

export default function Request() {
	const [data, setData] = useState([]);
	useEffect(() => {
		axios
			.get("http://localhost:5000/api/forms")
			.then((response) => {
				setData(response.data);
			})
			.catch((error) => {
				console.error("API Error:", error);
			});
	}, []);
	// Empty dependency array = runs ONCE on mount
	return (
		<div>
			<Nav />
			<Header
				title="Emergency Response for Admin"
				para="A centralized dashboard for admins and responders to manage
						emergency requests efficiently. It allows viewing incoming requests,
						verifying details, assigning ambulances, tracking statuses, and
						maintaining request history and reports. Users receive real-time
						notifications on ambulance status updates."
			/>

			<div className="why-main">
				<div className="why-content">
					<h2>Why</h2>
					<div className="why-cards">
						<div className="icon-ddssdf">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="40"
								height="40"
								viewBox="0 0 58 58"
								fill="none">
								<path
									d="M43.8221 24.0931L37.6139 19.1265V14.6566H39.3877C39.8581 14.6566 40.3093 14.4698 40.6419 14.1371C40.9746 13.8045 41.1614 13.3533 41.1614 12.8829V4.01401C41.1614 3.54357 40.9746 3.09241 40.6419 2.75976C40.3093 2.42711 39.8581 2.24023 39.3877 2.24023H18.1024C17.632 2.24023 17.1808 2.42711 16.8482 2.75976C16.5155 3.09241 16.3286 3.54357 16.3286 4.01401V12.8829C16.3286 13.3533 16.5155 13.8045 16.8482 14.1371C17.1808 14.4698 17.632 14.6566 18.1024 14.6566H19.8762V19.1265L13.668 24.0931C12.8383 24.7574 12.1685 25.5996 11.7079 26.5574C11.2474 27.5153 11.008 28.5644 11.0073 29.6273V50.1321C11.0073 51.5434 11.568 52.8969 12.5659 53.8948C13.5638 54.8928 14.9173 55.4534 16.3286 55.4534H41.1614C42.5727 55.4534 43.9262 54.8928 44.9242 53.8948C45.9221 52.8969 46.4828 51.5434 46.4828 50.1321V29.6273C46.4821 28.5644 46.2427 27.5153 45.7821 26.5574C45.3216 25.5996 44.6518 24.7574 43.8221 24.0931ZM19.8762 5.78778H23.4237V8.44844H26.9713V5.78778H30.5188V8.44844H34.0664V5.78778H37.6139V11.1091H19.8762V5.78778ZM34.0664 14.6566V18.2042H23.4237V14.6566H34.0664ZM15.8852 26.8602L22.2708 21.7517H35.2193L41.6049 26.8602C42.0197 27.1923 42.3546 27.6134 42.5849 28.0924C42.8152 28.5713 42.9349 29.0959 42.9352 29.6273V32.3944H14.5549V29.6273C14.5552 29.0959 14.6749 28.5713 14.9052 28.0924C15.1354 27.6134 15.4704 27.1923 15.8852 26.8602ZM42.9352 35.9419V44.8108H14.5549V35.9419H42.9352ZM41.1614 51.9058H16.3286C15.8582 51.9058 15.407 51.719 15.0744 51.3863C14.7417 51.0537 14.5549 50.6025 14.5549 50.1321V48.3583H42.9352V50.1321C42.9352 50.6025 42.7483 51.0537 42.4157 51.3863C42.083 51.719 41.6319 51.9058 41.1614 51.9058Z"
									fill="white"
								/>
								<path
									d="M39.3868 38.6035H18.1016V42.1511H39.3868V38.6035Z"
									fill="white"
								/>
							</svg>
						</div>
						<div className="why-inside-cards">
							<h2>Available in every situation</h2>
							<p>Learn from real-world emergencies.</p>
						</div>
					</div>
					<div className="why-cards">
						<div className="icon-ddssdf">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="40"
								height="40"
								viewBox="0 0 58 58"
								fill="none">
								<path
									d="M54.6941 9.06509C54.4916 8.89789 54.2545 8.77774 53.9999 8.71332C53.7453 8.64891 53.4795 8.64183 53.2219 8.6926C38.0384 11.8144 30.3757 3.5664 30.0564 3.21165C29.8901 3.02584 29.6864 2.87721 29.4587 2.77545C29.231 2.67369 28.9844 2.62109 28.735 2.62109C28.4856 2.62109 28.239 2.67369 28.0113 2.77545C27.7836 2.87721 27.5799 3.02584 27.4135 3.21165C27.4135 3.30033 19.538 11.8322 4.35448 8.6926C4.09378 8.63933 3.82443 8.64539 3.56639 8.71034C3.30835 8.77529 3.06823 8.89747 2.86382 9.06781C2.6594 9.23816 2.49593 9.45231 2.38551 9.69441C2.2751 9.9365 2.22056 10.2003 2.22595 10.4664V25.2242C2.19077 32.6325 4.82458 39.8057 9.64536 45.431C14.4661 51.0563 21.1515 54.7575 28.4778 55.8572H29.0099C36.3585 54.7761 43.0696 51.0781 47.9091 45.4434C52.7486 39.8088 55.391 32.6162 55.3504 25.1887V10.4309C55.3487 10.1689 55.2889 9.91054 55.1754 9.67439C55.062 9.43823 54.8976 9.23015 54.6941 9.06509ZM51.8029 25.1887C51.8397 31.7203 49.5332 38.0487 45.3023 43.0249C41.0713 48.0011 35.1964 51.2954 28.7438 52.3096C22.2913 51.2954 16.4163 48.0011 12.1854 43.0249C7.95444 38.0487 5.64802 31.7203 5.6848 25.1887V12.5594C18.1012 14.3332 25.8171 9.31342 28.7438 6.83014C31.6706 9.31342 39.3865 14.4041 51.8029 12.5594V25.1887Z"
									fill="white"
								/>
								<path
									d="M45.2579 15.4318C35.2893 17.3652 30.2517 12.2922 30.0389 12.0616C29.872 11.8865 29.671 11.7474 29.4483 11.6528C29.2256 11.5583 28.986 11.5103 28.744 11.5118C28.5021 11.5103 28.2624 11.5583 28.0398 11.6528C27.8171 11.7474 27.6161 11.8865 27.4492 12.0616C27.2541 12.2745 22.2166 17.3829 12.2302 15.4318C11.9708 15.3815 11.7034 15.3899 11.4476 15.4562C11.1918 15.5226 10.9541 15.6452 10.7518 15.8152C10.5495 15.9852 10.3877 16.1983 10.2783 16.4388C10.1689 16.6794 10.1146 16.9413 10.1194 17.2056V25.7019C10.1232 30.8632 11.9806 35.8515 15.3535 39.7583C18.7263 43.6651 23.3902 46.2304 28.4957 46.9872H28.9924C34.0979 46.2304 38.7618 43.6651 42.1346 39.7583C45.5075 35.8515 47.3649 30.8632 47.3686 25.7019V17.1701C47.3735 16.9059 47.3192 16.6439 47.2098 16.4034C47.1004 16.1628 46.9386 15.9498 46.7363 15.7798C46.534 15.6097 46.2963 15.4871 46.0405 15.4208C45.7847 15.3544 45.5173 15.3461 45.2579 15.3963V15.4318ZM43.8211 25.7019C43.8255 29.9678 42.3106 34.0959 39.5478 37.3462C36.785 40.5966 32.9549 42.7568 28.744 43.4396C24.5332 42.7568 20.7031 40.5966 17.9403 37.3462C15.1775 34.0959 13.6626 29.9678 13.667 25.7019V19.2454C18.9625 20.0604 24.3676 18.7886 28.744 15.6979C33.1213 18.7869 38.5257 20.0585 43.8211 19.2454V25.7019Z"
									fill="white"
								/>
								<path
									d="M30.5183 22.1543H26.9707V27.4756H21.6494V31.0232H26.9707V36.3445H30.5183V31.0232H35.8396V27.4756H30.5183V22.1543Z"
									fill="white"
								/>
							</svg>
						</div>
						<div className="why-inside-cards">
							<h2>Available in every situation</h2>
							<p>Learn from real-world emergencies.</p>
						</div>
					</div>
					<div className="why-cards">
						<div className="icon-ddssdf">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="40"
								height="40"
								viewBox="0 0 58 58"
								fill="none">
								<path
									d="M51.1821 39.6499L39.759 33.0692C39.3517 32.8379 38.8695 32.7772 38.4176 32.9001C37.9656 33.0231 37.5807 33.3198 37.3467 33.7255L30.766 45.1308C30.5333 45.536 30.4698 46.0166 30.5893 46.4683C30.7089 46.92 31.0019 47.3062 31.4046 47.5432L42.8099 54.1416C44.7264 55.1706 46.9683 55.4133 49.0606 54.8183C51.153 54.2232 52.9316 52.8371 54.0198 50.9535C55.108 49.0699 55.4203 46.8368 54.8906 44.7269C54.361 42.617 53.0309 40.7962 51.1821 39.6499ZM34.7215 45.3614L39.5284 37.0247L42.1536 38.5501L37.3467 46.8869L34.7215 45.3614ZM51.1644 49.2992C50.8517 49.8507 50.4325 50.3347 49.9313 50.723C49.4301 51.1113 48.8568 51.3962 48.2447 51.5612C47.6325 51.7262 46.9937 51.768 46.3652 51.6842C45.7368 51.6004 45.1312 51.3926 44.5837 51.073L40.4153 48.6784L45.24 40.3417L49.4083 42.754C50.5061 43.3919 51.3069 44.4382 51.6359 45.6645C51.9649 46.8908 51.7954 48.1975 51.1644 49.2992Z"
									fill="white"
								/>
								<path
									d="M20.1414 33.7255C19.9074 33.3198 19.5224 33.0231 19.0705 32.9001C18.6185 32.7772 18.1363 32.8379 17.729 33.0692L6.30595 39.6676C4.71034 40.5879 3.4636 42.0097 2.75965 43.7119C2.05571 45.414 1.93403 47.3011 2.41355 49.0796C2.89307 50.858 3.9469 52.4282 5.41111 53.5457C6.87532 54.6633 8.66783 55.2656 10.5098 55.2591C11.9737 55.2623 13.4122 54.8766 14.6782 54.1416L26.0835 47.5609C26.488 47.3224 26.7814 46.9333 26.8994 46.4789C26.96 46.2536 26.9755 46.0185 26.9451 45.7872C26.9146 45.5559 26.8388 45.3328 26.7221 45.1308L20.1414 33.7255ZM12.9044 51.073C12.0776 51.5575 11.1252 51.7848 10.1687 51.7259C9.21214 51.667 8.29483 51.3246 7.53368 50.7423C6.77253 50.16 6.20203 49.3643 5.89492 48.4565C5.58781 47.5487 5.558 46.57 5.8093 45.6452C6.14395 44.42 6.94659 43.3753 8.04425 42.7362L12.2481 40.3239L17.0727 48.6606L12.9044 51.073ZM20.1414 46.8869L15.3345 38.5501L17.9596 37.0424L22.7666 45.3614L20.1414 46.8869Z"
									fill="white"
								/>
								<path
									d="M31.867 32.1981H32.6829C35.0633 32.196 37.4115 31.649 39.5477 30.5989C41.6838 29.5488 43.5512 28.0235 45.0067 26.14C46.4621 24.2565 47.467 22.0648 47.9442 19.7328C48.4215 17.4008 48.3585 14.9905 47.76 12.6866C47.681 12.3789 47.5208 12.098 47.2962 11.8734C47.0715 11.6487 46.7906 11.4885 46.4829 11.4095C43.4817 10.6351 40.3168 10.7835 37.4012 11.8352C36.0145 7.84475 33.2713 4.46753 29.6498 2.29233C29.3801 2.13665 29.0743 2.05469 28.7629 2.05469C28.4515 2.05469 28.1457 2.13665 27.876 2.29233C24.2545 4.46753 21.5113 7.84475 20.1246 11.8352C17.1982 10.7762 14.0198 10.6278 11.0074 11.4095C10.6997 11.4885 10.4188 11.6487 10.1942 11.8734C9.96951 12.098 9.80932 12.3789 9.73033 12.6866C9.13186 14.9905 9.06884 17.4008 9.5461 19.7328C10.0234 22.0648 11.0282 24.2565 12.4837 26.14C13.9391 28.0235 15.8065 29.5488 17.9427 30.5989C20.0788 31.649 22.4271 32.196 24.8074 32.1981H25.6233C26.0536 32.5489 26.5037 32.8747 26.9714 33.1737V39.2932H30.5189V33.1205C30.9853 32.8387 31.4354 32.5307 31.867 32.1981ZM44.5495 14.6733C45.0587 17.7122 44.3821 20.8306 42.6592 23.3852C40.9364 25.9398 38.2987 27.7357 35.2904 28.4022C37.3801 25.3385 38.4988 21.7165 38.5009 18.0079C38.4924 17.1054 38.4213 16.2045 38.2881 15.3118C40.2764 14.5281 42.438 14.2893 44.5495 14.62V14.6733ZM12.9409 14.6733C15.0524 14.3425 17.2139 14.5813 19.2023 15.365C19.0715 16.2402 19.0004 17.1232 18.9894 18.0079C19.0022 21.6984 20.1204 25.3003 22.1999 28.349C19.1916 27.6824 16.5539 25.8866 14.8311 23.332C13.1082 20.7774 12.4316 17.6589 12.9409 14.62V14.6733ZM22.537 18.0079C22.5348 15.6456 23.097 13.3169 24.1769 11.2157C25.2568 9.11461 26.823 7.3019 28.7452 5.92856C30.5171 7.18786 31.9909 8.82092 33.0624 10.7124C34.1339 12.6038 34.7769 14.7075 34.9461 16.8747C35.1153 19.042 34.8065 21.22 34.0415 23.2548C33.2765 25.2896 32.074 27.1316 30.5189 28.6506V18.0079H26.9714V28.6506C25.5599 27.262 24.4404 25.605 23.6789 23.7773C22.9173 21.9496 22.5291 19.988 22.537 18.0079Z"
									fill="white"
								/>
							</svg>
						</div>
						<div className="why-inside-cards">
							<h2>Available in every situation</h2>
							<p>Learn from real-world emergencies.</p>
						</div>
					</div>
				</div>
				<div className="why-image">
					<img src={iamge} alt="" />
				</div>
			</div>
			<PatientTable data={data} />
			{/* <Footer /> */}
		</div>
	);
}

// const PatientTable = ({ data }) => {
// 	const navigate = useNavigate();

// 	function handleClick(patient) {
// 		console.log(patient);
// 		// Ensure that only serializable data is passed
// 		const patientdata = { ...patient }; // Clone object (assuming it's not an event)
// 		navigate("/ViewDetials", { state: patientdata });
// 	}
// 	return (
// 		<div className="table-container">
// 			<table className="patient-table">
// 				<thead>
// 					<tr>
// 						<th>Accident Image</th>
// 						<th>Email</th>
// 						<th>Emergency Type</th>
// 						<th>Location</th>
// 						<th>Action</th>
// 					</tr>
// 				</thead>
// 				<tbody>
// 					{data.map((accident, index) => (
// 						<tr key={index}>
// 							<td>
// 								<img
// 									src={
// 										accident.image
// 											? `http://localhost:5000/${accident.photo}`
// 											: "https://via.placeholder.com/150"
// 									}
// 									alt={"accdient"}
// 									className="alld-driver-image"
// 								/>
// 							</td>
// 							<td>{accident.email}</td>
// 							<td>{accident.emergencyType}</td>
// 							<td>{accident.location}</td>
// 							<td>
// 								<button
// 									className="assign-btn"
// 									onClick={() => handleClick(accident)}>
// 									Assign
// 								</button>
// 							</td>
// 						</tr>
// 					))}
// 				</tbody>
// 			</table>
// 		</div>
// 	);
// };

const PatientTable = ({ data }) => {
	const navigate = useNavigate();
	const [locations, setLocations] = useState({});

	// Function to get location name from coordinates
	const getLocationName = async (lat, lng) => {
		try {
			const response = await axios.get(
				`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
			);
			return response.data.display_name || "Location unavailable";
		} catch (error) {
			console.error("Error fetching location:", error);
			return "Location unavailable";
		}
	};

	// Fetch location names for all patients
	useEffect(() => {
		const fetchLocations = async () => {
			const locationData = {};
			for (const patient of data) {
				if (patient.latitude && patient.longitude) {
					const locationName = await getLocationName(
						patient.latitude,
						patient.longitude
					);
					locationData[patient._id] = locationName;
				}
			}
			setLocations(locationData);
		};

		fetchLocations();
	}, [data]);

	function handleClick(patient) {
		const patientData = {
			...patient,
			photo: patient.photo ? `http://localhost:5000/${patient.photo}` : null,
			locationName: locations[patient._id] || "Location unavailable",
		};
		navigate("/ViewDetials", { state: patientData });
	}

	return (
		<div className="table-container">
			<table className="patient-table">
				<thead>
					<tr>
						<th>Accident Image</th>
						<th>Email</th>
						<th>Emergency Type</th>
						<th>Location</th>
						<th>Action</th>
					</tr>
				</thead>
				<tbody>
					{data.map((patient) => (
						<tr key={patient._id}>
							<td>
								<div className="alld-driver-image">
									<img
										src={
											patient.photo
												? `http://localhost:5000/${patient.photo}`
												: "https://via.placeholder.com/150"
										}
										alt="Accident scene"
										className=""
										onError={(e) => {
											e.target.src = "https://via.placeholder.com/150";
										}}
									/>
								</div>
							</td>
							<td>{patient.email}</td>
							<td>{patient.emergencyType}</td>
							<td>
								{locations[patient._id] ? (
									<>
										{locations[patient._id].split(" ").slice(0, 3).join(" ")}
										{locations[patient._id].split(" ").length > 5 && "..."}
									
									</>
								) : (
									"Loading location..."
								)}
							</td>
							<td>
								<button
									className="assign-btn"
									onClick={() => handleClick(patient)}>
									Assign
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
