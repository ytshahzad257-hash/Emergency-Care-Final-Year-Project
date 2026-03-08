import React, { useState, useEffect, useRef } from "react";
import Nav from "../Navbar/Nav";
import "./chat.css";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

export default function Chat() {
	const [messages, setMessages] = useState([]);
	const [newMessage, setNewMessage] = useState("");
	const [isAdmin, setIsAdmin] = useState(false);
	const [userName, setUserName] = useState("User");
	const socket = useRef(null);
	const navigate = useNavigate();

	const getCookie = (name) => {
		const value = `; ${document.cookie}`;
		const parts = value.split(`; ${name}=`);
		if (parts.length === 2) return decodeURIComponent( parts.pop().split(";").shift());
	};

	// Handle user authentication and role
	useEffect(() => {
		const token = localStorage.getItem("token");
		const userCookie = getCookie("user");

		if (!token && !userCookie) {
			navigate("/login");
			return;
		}

		// Get user name from localStorage or cookie
		const storedUserName =
			localStorage.getItem("userName") ||
			(userCookie ? JSON.parse(userCookie).name : "User");
		setUserName(storedUserName);

		// Check if admin
		try {
			const userRole = localStorage.getItem("userRole");
			if (userRole) {
				const role = userRole.startsWith("{")
					? JSON.parse(userRole).role
					: userRole;
				setIsAdmin(role === "admin");
			}
		} catch (error) {
			console.error("Error parsing userRole:", error);
			setIsAdmin(false);
		}
	}, [navigate]);

	// Connect to Socket.IO server
	useEffect(() => {
		const token = localStorage.getItem("token");
		const userCookie = getCookie("user");

		if (token || userCookie) {
			socket.current = io("http://localhost:5000", {
				withCredentials: true,
			});

			// Send join event with user data
			socket.current.emit("join", {
				role: isAdmin ? "admin" : "user",
				name: userName,
			});

			// Handle incoming messages
			socket.current.on("message", (data) => {
				setMessages((prevMessages) => [
					...prevMessages,
					{
						type: data.type,
						content: data.content,
						sender: data.sender,
						timestamp: new Date().toLocaleTimeString(),
					},
				]);
			});

			// Cleanup on component unmount
			return () => {
				socket.current.disconnect();
			};
		}
	}, [isAdmin, userName]);

	const handleSendMessage = () => {
		if (newMessage.trim() !== "") {
			const messageData = {
				type: isAdmin ? "admin" : "user",
				content: newMessage,
				sender: isAdmin ? "Admin" : userName,
			};

			socket.current.emit("message", messageData);
			// Add to local state immediately for instant feedback
			setMessages((prev) => [
				...prev,
				{
					...messageData,
					timestamp: new Date().toLocaleTimeString(),
				},
			]);
			setNewMessage("");
		}
	};

	const handleFileUpload = (event) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = (e) => {
				const imageUrl = e.target.result;
				const messageData = {
					type: "user",
					content: imageUrl,
					sender: userName,
				};
				socket.current.emit("message", messageData);
				setMessages((prev) => [
					...prev,
					{
						...messageData,
						timestamp: new Date().toLocaleTimeString(),
					},
				]);
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<div>
			<Nav />
			<div className="chat-container">
				<h2 className="chat-title">
					{isAdmin ? "Admin Chat Panel" : "Talk to Admin"}
				</h2>

				{/* Chat Messages */}
				<div className="chatbox">
					{messages.map((msg, index) => (
						<div
							key={index}
							className={`chat-message ${
								msg.type === "user" ? "user-message" : "admin-message"
							}`}>
							<div className="message-header">
								<strong>{msg.sender}</strong>
								<span className="message-time">{msg.timestamp}</span>
							</div>
							{msg.content.startsWith("data:image") ? (
								<img
									src={msg.content}
									alt="Uploaded"
									className="message-image"
								/>
							) : (
								<p className="message-text">{msg.content}</p>
							)}
						</div>
					))}
				</div>

				{/* User Input Section */}
				<div className="user-input">
					<input
						type="text"
						placeholder={isAdmin ? "Type a reply..." : "Type a message..."}
						value={newMessage}
						onChange={(e) => setNewMessage(e.target.value)}
						onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
					/>

					{/* File Upload (only for users) */}
					{!isAdmin && (
						<label htmlFor="file-upload" className="file-upload-button">
							📎
							<input
								id="file-upload"
								type="file"
								accept="image/*"
								style={{ display: "none" }}
								onChange={handleFileUpload}
							/>
						</label>
					)}

					<button className="send-button" onClick={handleSendMessage}>
						Send
					</button>
				</div>

				{!isAdmin && (
					<div className="user-name-display">You are: {userName}</div>
				)}
			</div>
		</div>
	);
}
