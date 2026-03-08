import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import Nav from "../Navbar/Nav";
import locationImage from "../../../src/image/image.png";
import cardimage1 from "../../../src/image/amb2.png";
import cardimage2 from "../../../src/image/Ambulance Dispatcher.jpg";
import cardimage3 from "../../../src/image/amb3.png";
import Footer from "../footer/Footer";
import "./home.css";
// import Wcu from "../why choose us/Wcu.jsx";
export default function Home() {
	return (
		<div>
			<Nav />
			<Part1 />
			{/* <Wcu/> */}
			<Part2 />
			<Part3 />
			<Part4 />
			<Part5 />
			<Footer />
		</div>
	);
}

function Part1() {
	return (
		<div className="asfdasd">
			<div className="here-image">
				<h2>
					<b>
						Choose Emergency. <br /> In This Time.
					</b>
				</h2>
				<p>
					The system pre-populates the user’s name and phone number from their
					profile, eliminating the need for manual entry and ensuring a quick
					submission process.
				</p>
				<button>
					<Link to="/fillform">Fill Emergency Form</Link>
				</button>
			</div>
		</div>
	);
}

function Part2() {
	return (
		<div className="part2-main">
			<div className="part2-left">
				<div className="part2-left-main">
					<h2>Emergency Care</h2>
					<h1>Accurate Location Of real time Automatically Saves</h1>
					<p>
						Users can either input their address manually or choose their
						location from a map, helping emergency responders reach them
						efficiently.
					</p>
				</div>
			</div>
			<div className="part2-right">
				<img src={locationImage} alt="" />
			</div>
		</div>
	);
}

function Part3() {
	return (
		<div className="part3-mains">
			<h2>Our Services</h2>
			<div className="part3_main">
				<div className="Part_cards">
					<div className="card-image">
						<img src={cardimage1} alt="" />
					</div>
					<h2>Quick Request System</h2>
					<p>
						Simple and fast emergency request submission with location, contact
						info, and emergency details
					</p>
				</div>
				<div className="Part_cards">
					<div className="card-image">
						<img src={cardimage2} alt="" />
					</div>
					<h2>Emergency ambulance Dispatch</h2>
					<p>
						Instantly connect users with nearby available ambulances based on
						real-time location tracking and priority level
					</p>
				</div>
				<div className="Part_cards">
					<div className="card-image">
						<img src={cardimage3} alt="" />
					</div>
					<h2>Driver and Vehicle Management</h2>
					<p>
						Admin panel to manage driver profiles, availability status, and
						ambulance details.
					</p>
				</div>
			</div>
		</div>
	);
}

function Part4() {
	const videoData = [
		{
			title: "How to Make a Sling",
			url: "https://youtu.be/PwfBGkBXkFA?si=9sHv5iaDwzYOweVS",
		},
		{
			title: "Adult CPR Tutorial",
			url: "https://youtu.be/BQNNOh8c8ks?si=avttssTmVzWbqL15",
		},
		{
			title: "Treating Poisoning",
			url: "https://youtu.be/b2ieb8BZJuY?si=sHh-kFnSMrESiFH5",
		},
		{
			title: "Managing Severe Bleeding",
			url: "https://youtu.be/NxO5LvgqZe0?si=oCQ8e8iDJLyXNkqY",
		},
		{
			title: "Responding to Shock",
			url: "https://youtu.be/61urGQrmeNM?si=-R_0OrvULKmwIz5B",
		},
		{
			title: "Baby Electric Shock Response",
			url: "https://youtu.be/Qld84UtmFpE?si=W0cqBlOGVSTU0PhK",
		},
		{
			title: "Treating Fever",
			url: "https://youtu.be/faLkXDXrhnM?si=IMhJFpAKpbhBq_Wd",
		},
		{
			title: "Asthma Attack Aid",
			url: "https://youtu.be/hdVKpUR513M?si=kInyWp1lCqqUnYSD",
		},
		{
			title: "Handling Fainting",
			url: "https://youtu.be/ddHKwkMwNyI?si=UWTqlL_V9fS5DH-4",
		},
		{
			title: "Dealing with Heat Exhaustion",
			url: "https://youtu.be/R6VdoV8dZRc?si=u8QnI1xAkL3u714X",
		},
	];

	// Helper to convert YouTube URL to embed link
	const getEmbedUrl = (url) => {
		const videoId =
			new URL(url).searchParams.get("v") ||
			url.split("youtu.be/")[1].split("?")[0];
		return `https://www.youtube.com/embed/${videoId}`;
	};

	return (
		<div className="part4-main">
			<div className="part4centerdiv">
				<h2>First Aid Tips for Everyday Emergencies</h2>
				<p>
					Knowing basic first aid can help save lives and prevent minor injuries
					from worsening. Here are crucial tips to handle common emergencies
					effectively.
				</p>
			</div>

			<div className="video-grid">
				{videoData.map((video, index) => (
					<div className="video-item" key={index}>
						<iframe
							width="100%"
							height="315"
							src={getEmbedUrl(video.url)}
							frameBorder="0"
							title={`Video ${index + 1}: ${video.title}`}
							allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen></iframe>
						<p className="vodeos-title">{video.title}</p>
					</div>
				))}
			</div>
		</div>
	);
}

function Part5() {
	// State to track the current image index
	const [currentIndex, setCurrentIndex] = useState(0);

	// Array of image URLs
	const images = [
		"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s",
		"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBfT30FtTglocbmjWvEFozrSlwvEQGrGK_i_0fiWu_3rKr8mDj87aR61H5D_5QzAWW-2A&usqp=CAU",
		"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zwhySGCEBxRRFYIcQgvOLOpRGqrT3d7Qng&s",
		"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBfT30FtTglocbmjWvEFozrSlwvEQGrGK_i_0fiWu_3rKr8mDj87aR61H5D_5QzAWW-2A&usqp=CAU",
	];

	// Array of corresponding titles for the images
	const titles = [
		"Inventor or other results, nothing is greater than the pleasure of those who are satisfied with it.",
		"Life's great consequences are borne by deserters.",
		"Inventor or other results, nothing is greater than the pleasure of those who are satisfied with it.",
		"Life's great consequences are borne by deserters.",
	];

	// Function to handle Slide Right (Next image)
	const slideRight = () => {
		setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
	};

	// Function to handle Slide Left (Previous image)
	const slideLeft = () => {
		setCurrentIndex(
			(prevIndex) => (prevIndex - 1 + images.length) % images.length
		);
	};

	return (
		<div className="part5-main">
			<div className="part5-mainabasl"></div>
			<div className="part5main">
				<div className="part5left">
					{/* Dynamically update the title based on currentIndex */}
					<h2>{titles[currentIndex]}</h2>
					<div className="rectanglediv">
						<div className="cirles"></div>
						<div className="lines"></div>
					</div>
					<div className="leftrightbuttons">
						<button onClick={slideLeft}>
							<Icon
								icon="iconamoon:arrow-left-2-light"
								width="32"
								height="32"
							/>
						</button>
						<button onClick={slideRight}>
							<Icon
								icon="iconamoon:arrow-right-2-light"
								width="32"
								height="32"
							/>
						</button>
					</div>
				</div>
				<div className="part5right">
					{/* Display the image based on currentIndex */}
					<div className="abasdfasdf"></div>
					<div className="sdaf">
						<div
							className={`dots ${
								currentIndex === 0 ? "dots-active" : ""
							}`}></div>
						<div
							className={`dots ${
								currentIndex === 1 ? "dots-active" : ""
							}`}></div>
						<div
							className={`dots ${
								currentIndex === 2 ? "dots-active" : ""
							}`}></div>
						<div
							className={`dots ${
								currentIndex === 3 ? "dots-active" : ""
							}`}></div>
					</div>
					<img src={images[currentIndex]} alt="slider" />
				</div>
			</div>
		</div>
	);
}
