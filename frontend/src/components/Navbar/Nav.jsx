// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";

// export default function Nav() {
// 	const [isSidebarOpen, setIsSidebarOpen] = useState(false);
// 	const [userData, setUserData] = useState({
// 		username: "",
// 		role: "", // Add role to your state
// 	});

// 	// Function to get a cookie by name
// 	const getCookie = (name) => {
// 		const value = `; ${document.cookie}`;
// 		const parts = value.split(`; ${name}=`);
// 		if (parts.length === 2) return parts.pop().split(";").shift();
// 	};

// 	// Fetch user data from cookies or token
// 	useEffect(() => {
// 		// Check for the "user" cookie
// 		const userCookie = getCookie("user");

// 		if (userCookie) {
// 			try {
// 				// Decode the URL-encoded string and parse it as JSON
// 				const decodedUserCookie = decodeURIComponent(userCookie);
// 				const user = JSON.parse(decodedUserCookie);
// 				setUserData({
// 					username: user.name,
// 					role: user.role, // Extract role from cookie
// 				});
// 			} catch (error) {
// 				console.error("Error parsing user cookie:", error);
// 			}
// 		} else {
// 			// If no "user" cookie, check for a token in localStorage or cookies
// 			const token = localStorage.getItem("token") || getCookie("token");

// 			if (token) {
// 				try {
// 					// Decode the token to get user data
// 					setUserData({
// 						username: localStorage.getItem("userName"),

// 						role: localStorage.getItem("userRole"), // Extract role from token
// 					});
// 				} catch (error) {
// 					console.error("Error decoding token:", error);
// 				}
// 			} else {
// 				// If no cookie or token, fallback to localStorage
// 				const storedName = localStorage.getItem("userName");
// 				const storedRole = localStorage.getItem("userRole");

// 				if (storedName && storedRole) {
// 					setUserData({
// 						username: storedName,
// 						role: storedRole,
// 					});
// 				}
// 			}
// 		}
// 	}, []);

// 	const toggleSidebar = () => {
// 		setIsSidebarOpen(!isSidebarOpen);
// 	};
// 	const handleLogout = () => {
// 		// Remove items from localStorage
// 		localStorage.removeItem("token");
// 		localStorage.removeItem("userName");
// 		localStorage.removeItem("userRole");
// 		localStorage.removeItem("_id");

// 		// Remove cookies
// 		document.cookie.split(";").forEach((cookie) => {
// 			const [name] = cookie.split("=");
// 			document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
// 		});

// 		// Reload the page
// 		window.location.reload();
// 	};

// 	return (
// 		<div className="nav-container">
// 			<div className="logo-section">
// 				<div className="logdiv">
// 					<Link to="/">
// 						<svg
// 							xmlns="http://www.w3.org/2000/svg"
// 							width="30"
// 							height="30"
// 							viewBox="0 0 30 30"
// 							fill="none">
// 							<g clip-path="url(#clip0_192_895)">
// 								<path
// 									d="M16.5318 16.2371H21.0675C23.0117 16.2371 24.8762 15.4648 26.251 14.0901C27.6257 12.7154 28.398 10.8508 28.398 8.90666C28.398 6.96249 27.6257 5.09796 26.251 3.72322C24.8762 2.34849 23.0117 1.57617 21.0675 1.57617H7.78102C7.05196 1.57617 6.35276 1.86579 5.83723 2.38132C5.32171 2.89684 5.03209 3.59604 5.03209 4.3251C5.03209 5.05417 5.32171 5.75337 5.83723 6.26889C6.35276 6.78442 7.05196 7.07404 7.78102 7.07404H10.53C11.259 7.07404 11.9582 6.78442 12.4737 6.26889C12.9893 5.75337 13.2789 5.05417 13.2789 4.3251V3.40879H21.0675C22.5257 3.40879 23.9241 3.98803 24.9551 5.01908C25.9862 6.05013 26.5654 7.44853 26.5654 8.90666C26.5654 10.3648 25.9862 11.7632 24.9551 12.7942C23.9241 13.8253 22.5257 14.4045 21.0675 14.4045H17.1915C17.332 13.8038 17.4027 13.1888 17.4023 12.5719V10.7393C17.4023 10.4963 17.3057 10.2632 17.1339 10.0914C16.9621 9.91951 16.729 9.82297 16.486 9.82297H1.825C1.58198 9.82297 1.34891 9.91951 1.17707 10.0914C1.00523 10.2632 0.908691 10.4963 0.908691 10.7393V12.5719C0.915759 13.867 1.22978 15.1419 1.825 16.2921C1.24138 17.0701 0.920457 18.0136 0.908691 18.9861C0.908691 20.2012 1.39139 21.3665 2.2506 22.2257C2.67603 22.6512 3.1811 22.9886 3.73696 23.2189C4.29282 23.4491 4.88859 23.5676 5.49025 23.5676H8.23918V24.4839H6.40656C5.79901 24.4839 5.21634 24.7253 4.78673 25.1549C4.35713 25.5845 4.11578 26.1672 4.11578 26.7747C4.11578 27.3823 4.35713 27.9649 4.78673 28.3945C5.21634 28.8242 5.79901 29.0655 6.40656 29.0655H11.9044C12.3497 29.0641 12.785 28.9335 13.1575 28.6895C13.53 28.4455 13.8236 28.0987 14.0028 27.691H19.6839C20.2649 27.6848 20.8314 27.5087 21.3135 27.1845C21.7957 26.8603 22.1725 26.4021 22.3975 25.8664C22.6225 25.3307 22.6858 24.7409 22.5798 24.1696C22.4737 23.5983 22.2029 23.0706 21.8006 22.6513C21.5277 22.3639 21.1995 22.1345 20.8358 21.977C20.4721 21.8196 20.0803 21.7373 19.6839 21.735H10.0718V20.7637C11.441 20.609 12.7496 20.1136 13.8781 19.3229C15.0066 18.5322 15.9189 17.4713 16.5318 16.2371ZM11.4463 4.3251C11.4463 4.56813 11.3497 4.80119 11.1779 4.97303C11.006 5.14488 10.773 5.24142 10.53 5.24142H7.78102C7.538 5.24142 7.30494 5.14488 7.13309 4.97303C6.96125 4.80119 6.86471 4.56813 6.86471 4.3251C6.86471 4.08208 6.96125 3.84902 7.13309 3.67718C7.30494 3.50533 7.538 3.40879 7.78102 3.40879H11.4463V4.3251ZM5.49025 21.735C5.04191 21.734 4.60065 21.6233 4.20491 21.4126C3.80916 21.2019 3.47096 20.8976 3.21977 20.5262C2.96859 20.1549 2.81204 19.7277 2.76378 19.282C2.71552 18.8363 2.77702 18.3855 2.9429 17.969C4.29004 19.5385 6.18322 20.5375 8.23918 20.7637V21.735H5.49025ZM11.9044 27.2329H6.40656C6.28505 27.2329 6.16851 27.1846 6.08259 27.0987C5.99667 27.0128 5.9484 26.8962 5.9484 26.7747C5.9484 26.6532 5.99667 26.5367 6.08259 26.4508C6.16851 26.3648 6.28505 26.3166 6.40656 26.3166H11.9044C12.0259 26.3166 12.1425 26.3648 12.2284 26.4508C12.3143 26.5367 12.3626 26.6532 12.3626 26.7747C12.3626 26.8962 12.3143 27.0128 12.2284 27.0987C12.1425 27.1846 12.0259 27.2329 11.9044 27.2329ZM19.6839 23.5676C19.8344 23.566 19.9835 23.5952 20.1222 23.6535C20.2609 23.7118 20.3862 23.798 20.4903 23.9067C20.5981 24.0114 20.6837 24.1368 20.7419 24.2753C20.8002 24.4139 20.8299 24.5627 20.8293 24.713C20.8293 25.0168 20.7086 25.3081 20.4938 25.5229C20.279 25.7377 19.9877 25.8584 19.6839 25.8584H14.0028C13.8236 25.4508 13.53 25.1039 13.1575 24.8599C12.785 24.6159 12.3497 24.4853 11.9044 24.4839H10.0718V23.5676H19.6839ZM9.15549 18.9861C7.45434 18.9861 5.82287 18.3103 4.61998 17.1074C3.41709 15.9045 2.74131 14.273 2.74131 12.5719V11.6556H15.5697V12.5719C15.5697 14.273 14.8939 15.9045 13.691 17.1074C12.4881 18.3103 10.8566 18.9861 9.15549 18.9861Z"
// 									fill="white"
// 								/>
// 								<path
// 									d="M8.24023 12.5723H5.49023V14.4056H8.24023V12.5723Z"
// 									fill="white"
// 								/>
// 								<path
// 									d="M12.8218 12.5723H10.0718V14.4056H12.8218V12.5723Z"
// 									fill="white"
// 								/>
// 							</g>
// 							<defs>
// 								<clipPath id="clip0_192_895">
// 									<rect
// 										width="29.322"
// 										height="29.322"
// 										fill="white"
// 										transform="translate(-0.00756836 0.660156)"
// 									/>
// 								</clipPath>
// 							</defs>
// 						</svg>
// 					</Link>
// 				</div>
// 				<div>
// 					<Link to="/" style={{ textDecoration: "none" }}>
// 						<h2>Emergency Care</h2>
// 						<p>E Care</p>
// 					</Link>
// 				</div>
// 			</div>

// 			{/* Hamburger Menu Button */}
// 			<div className="menu-icon" onClick={toggleSidebar}>
// 				☰
// 			</div>

// 			{/* Navigation Links */}
// 			<ul className="nav-links">
// 				<li>
// 					<Link to="/">Home</Link>
// 				</li>

// 				<li>
// 					<Link to="/about">Abouts Us</Link>
// 				</li>
// 				<li>
// 					<Link to="/fillform">Fill Emergency Form</Link>
// 				</li>

// 				{userData.role === "admin" && (
// 					<li>
// 						<Link to="/admin">Admin </Link>
// 					</li>
// 				)}
// 				{userData.role === "driver" && (
// 					<li>
// 						<Link to="/driver">Driver</Link>
// 					</li>
// 				)}

// 				<li>
// 					<Link to="/chatus">Chat Us</Link>
// 				</li>

// 				{/* <li>
// 					<Link to="/successful">Successful</Link>
// 				</li> */}
// 			</ul>

// 			{/* Login Button or User Name */}
// 			<div className="login-section">
// 				{userData.username ? (
// 					<div className="">
// 						<span className="username">{userData.username.split(" ")[0]}</span>
// 						<button className="logout-button">logout</button>
// 						<button
// 							style={{ marginLeft: "15px" }}
// 							onClick={handleLogout}
// 							className="login-button">
// 							<Link to="/Signup">SIGN UP</Link>
// 						</button>
// 					</div>
// 				) : (
// 					<button className="login-button">
// 						<Link to="/login">LOGIN</Link>
// 					</button>
// 				)}
// 			</div>

// 			{/* Sidebar for mobile */}
// 			<div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
// 				<div className="close-icon" onClick={toggleSidebar}>
// 					✕
// 				</div>
// 				<ul className="sidebar-links">
// 					<li>
// 						<Link to="/" onClick={toggleSidebar}>
// 							Home
// 						</Link>
// 					</li>
// 					<li>
// 						<Link to="/admin-response" onClick={toggleSidebar}>
// 							Admin Response
// 						</Link>
// 					</li>
// 					<li>
// 						<Link to="/revving" onClick={toggleSidebar}>
// 							Revving
// 						</Link>
// 					</li>
// 					<li>
// 						<Link to="/assign-ambulance" onClick={toggleSidebar}>
// 							Assign Ambulance
// 						</Link>
// 					</li>
// 					<li>
// 						<Link to="/successful" onClick={toggleSidebar}>
// 							Successful
// 						</Link>
// 					</li>
// 				</ul>
// 			</div>
// 		</div>
// 	);
// }
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

// Helper: Get cookie value (defined once)
const getCookie = (name) => {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop().split(";").shift();
	return null;
};

export default function Nav() {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);
	const [userData, setUserData] = useState({
		username: "",
		role: "",
	});

	// Fetch user data from cookies/localStorage
	useEffect(() => {
		const fetchUserData = () => {
			// Check cookies first
			const userCookie = getCookie("user");
			if (userCookie) {
				try {
					const decoded = decodeURIComponent(userCookie);
					const user = JSON.parse(decoded);
					setUserData({
						username: user.name || user.username || "",
						role: user.role || "",
					});
					return;
				} catch (error) {
					console.error("Cookie parse error:", error);
				}
			}

			// Fallback to localStorage
			setUserData({
				username: localStorage.getItem("userName") || "",
				role: localStorage.getItem("userRole") || "",
			});
		};

		fetchUserData();
	}, []);

	console.log(userData);

	const toggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen);
	};

	const handleLogout = () => {
		// Clear localStorage
		localStorage.removeItem("token");
		localStorage.removeItem("userName");
		localStorage.removeItem("userRole");
		localStorage.removeItem("_id");

		// Clear all cookies
		document.cookie.split(";").forEach((cookie) => {
			const [name] = cookie.split("=");
			document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
		});

		// Reset user data and reload
		setUserData({ username: "", role: "" });
		window.location.href = "/login"; // Better than reload
	};

	return (
		<div className="nav-container">
			{/* Logo Section */}
			<div className="logo-section">
				<div className="logdiv">
					<Link to="/">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="30"
							height="30"
							viewBox="0 0 30 30"
							fill="none">
							{/* Your SVG path data */}
						</svg>
					</Link>
				</div>
				<div>
					<Link to="/" style={{ textDecoration: "none" }}>
						<h2>Emergency Care</h2>
						<p>E Care</p>
					</Link>
				</div>
			</div>

			{/* Hamburger Menu */}
			<div className="menu-icon" onClick={toggleSidebar}>
				☰
			</div>

			{/* Main Navigation */}
			<ul className="nav-links">
				<li>
					<Link to="/">Home</Link>
				</li>
				<li>
					<Link to="/about">About Us</Link>
				</li>
				<li>
					<Link to="/fillform">Fill Emergency Form</Link>
				</li>

				{/* Role-based links */}
				{userData.role === "admin" && (
					<li>
						<Link to="/admin">Admin</Link>
					</li>
				)}
				{userData.role === "driver" && (
					<li>
						<Link to="/driver">Driver</Link>
					</li>
				)}

				<li>
					<Link to="/chatus">Chat Us</Link>
				</li>
			</ul>

			{/* User Section */}
			<div className="login-section">
				{userData.username ? (
					<div className="user-container">
						<span className="username ">
							Hi, {userData.username.split(" ")[0]}
						</span>
						<button onClick={handleLogout} className=" login-button">
							LOGOUT
						</button>
					</div>
				) : (
					<button className="login-button">
						<Link to="/login">LOGIN</Link>
					</button>
				)}
			</div>

			{/* Mobile Sidebar */}
			<div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
				<div className="close-icon" onClick={toggleSidebar}>
					✕
				</div>
				<ul className="sidebar-links">
					<li>
						<Link to="/" onClick={toggleSidebar}>
							Home
						</Link>
					</li>
					{userData.role === "admin" && (
						<>
							<li>
								<Link to="/admin-response" onClick={toggleSidebar}>
									Admin Response
								</Link>
							</li>
							<li>
								<Link to="/assign-ambulance" onClick={toggleSidebar}>
									Assign Ambulance
								</Link>
							</li>
						</>
					)}
					<li>
						<Link to="/successful" onClick={toggleSidebar}>
							Successful Cases
						</Link>
					</li>
				</ul>
			</div>
		</div>
	);
}
