import React from "react";
import { Navigate } from "react-router-dom";

// Get a cookie by name
const getCookie = (name) => {
	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) return parts.pop().split(";").shift();
	return null;
};

// Get role from user cookie
const getUserRoleFromCookie = () => {
	const userCookie = getCookie("user");
	if (!userCookie) return null;

	try {
		const decoded = decodeURIComponent(userCookie);
		const user = JSON.parse(decoded);
		console.log("✅ Role from cookie:", user.role);
		return user.role;
	} catch (err) {
		console.error("❌ Failed to parse user cookie:", err);
		return null;
	}
};

const PrivateRoute = ({ children }) => {
	const userRole = localStorage.getItem("userRole") || getUserRoleFromCookie();

	console.log("🔒 PrivateRoute - role:", userRole);

	// If no role, or not admin — redirect to login
	if (!userRole || userRole !== "admin") {
		return <Navigate to="/login" replace />;
	}

	return children;
};

export default PrivateRoute;
