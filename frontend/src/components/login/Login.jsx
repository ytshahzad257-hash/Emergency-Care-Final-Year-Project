import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Icon } from "@iconify/react";
import bannerImage from "../../../src/image/attachment_137919709 1.png";
import "./login.css";
import { Link } from "react-router-dom";
import Nav from "../Navbar/Nav";
export default function Login() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();

	const onSubmit = async (data) => {
		try {
			const response = await axios.post("http://localhost:5000/login", data, {
				withCredentials: true,
			});
			if (response.status === 200) {
				console.log(response);
				const { token } = response.data;
				const { name, role, _id } = response.data.user;
				alert("Login successful!");
				localStorage.setItem("token", token);
				localStorage.setItem("userName", name);
				localStorage.setItem("userRole", role);
				localStorage.setItem("_id", _id);
				reset();
			}
		} catch (error) {
			alert("Login failed. Check your credentials.");
			console.error("Error:", error);
		}
	};

	// Redirect user to Google OAuth
	const handleGoogleLogin = () => {
		window.location.href = "http://localhost:5000/auth/google";
	};

	return (
		<div className="container-wrapper">
			<Nav/>
			<div className="header-box">
				<div className="text-section">
					<h2>
						Welcome Back to <span>Medicine</span>
					</h2>
					<p>Sign in to continue your journey.</p>
				</div>
				<img src={bannerImage} alt="Login" className="image-banner" />
			</div>
			<div className="form-containersdf">
				<div className="top-text">
					<p>
						Don’t have an account? <Link to="/signup"> Sign up</Link>
					</p>
				</div>
				<form onSubmit={handleSubmit(onSubmit)} className="form-content">
					<h2>Login</h2>
					<p>Enter your credentials to access your account.</p>
					<div className="input-group">
						<input
							placeholder="Email"
							type="email"
							id="email"
							{...register("email", { required: "Email is required" })}
						/>
						{errors.email && <p className="error">{errors.email.message}</p>}
					</div>
					<div className="input-group">
						<input
							placeholder="Password"
							type="password"
							id="password"
							{...register("password", { required: "Password is required" })}
						/>
						{errors.password && (
							<p className="error">{errors.password.message}</p>
						)}
					</div>
					<div className="rememberme">
						<label>
							<input type="checkbox" />
							<span className="checkmark"></span>
						</label>
						<p>Remember me</p>
					</div>
					<button type="submit" className="login-btn">
						Login
					</button>
					<div className="divor">or</div>
					<button
						type="button"
						className="google-btn"
						onClick={handleGoogleLogin}>
						<Icon icon="flat-color-icons:google" width="25" height="25" />
						Continue With Google
					</button>
				</form>
			</div>
		</div>
	);
}
