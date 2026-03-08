import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import "./sign.css";
import bannerImage from "../../../src/image/attachment_137919709 1.png";
import { Link } from "react-router-dom";
import Nav from "../Navbar/Nav";
export default function Signup() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();

	const onSubmit = async (data) => {
		try {
			const response = await axios.post("http://localhost:5000/register", data);
			if (response.status === 201) {
				alert("Signup successful!");
				reset(); // Reset form fields after success
			}
		} catch (error) {
			alert("Signup failed. Try again.");
			console.error("Error:", error);
		}
	};

	return (
		<div className="container-wrappers">
			<Nav/>
			<div className="header-box1">
				<div className="text-section1">
					<h2>Join Us at Medicine</h2>
					<p>Your journey to better healthcare starts here.</p>
				</div>
				<img src={bannerImage} alt="Signup" className="image-banner" />
			</div>
			<div className="form-containesr">
				<div className="top-text1">
					<p>
						Already have an account? <Link to={"/login"}>Login</Link>
					</p>
				</div>
				<form onSubmit={handleSubmit(onSubmit)} className="form-contentss">
					<h2>Sign Up</h2>
					<p>Create your account to get started!</p>
					<div className="input-group">
						<input
							placeholder="Name"
							type="text"
							id="name"
							{...register("name", { required: "Name is required" })}
						/>
						{errors.name && <p className="error">{errors.name.message}</p>}
					</div>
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
							{...register("password", {
								required: "Password is required",
								minLength: {
									value: 6,
									message: "Password must be at least 6 characters",
								},
							})}
						/>
						{errors.password && (
							<p className="error">{errors.password.message}</p>
						)}
					</div>
					<div className="input-group">
						<input
							placeholder="Confirm Password"
							type="password"
							id="confirm-password"
							{...register("confirmPassword", {
								required: "Confirm password is required",
							})}
						/>
						{errors.confirmPassword && (
							<p className="error">{errors.confirmPassword.message}</p>
						)}
					</div>
					<button type="submit" className="login-btn">
						Sign Up
					</button>
					<div className="divor">or</div>
					<button type="button" className="google-btn">
						Sign Up with Google
					</button>
				</form>
			</div>
		</div>
	);
}
