import React from "react";
import "./about.css";
import Nav from "../Navbar/Nav";
import image1 from "../../../src/image/Rectangle 158.png";
import image2 from "../../../src/image/Rectangle 158 (1).png";
import Footer from '../footer/Footer'
export default function About() {
	return (
		<div>
			<Nav />
			<div className="abouts-banner-image-div">
				<div className="abouts-banner-content">
					<h2>About Us</h2>
					<p>
						A centralized dashboard for admins and responders to manage
						emergency requests efficiently. It allows viewing incoming requests,
						verifying details, assigning ambulances, tracking statuses, and
						maintaining request history and reports. Users receive real-time
						notifications on ambulance status updates.
					</p>
				</div>
			</div>
			<h2 className="my-h2-aboutspage">About Us</h2>
			<div className="about-main-content">
				<div className="about-cards">
					<div className="aboutImagediv">
						<img src={image1} alt="" />
					</div>
					<div className="about-cards-content">
						<h3>Meet the Team</h3>
						<p>
							At the Medical Research Insights Hub, our mission is to empower
							the global medical community with accessible, reliable, and
							cutting-edge research insights. By fostering collaboration and
							providing data-driven resources, we aim to advance medical
							innovation and improve healthcare outcomes worldwide.
						</p>
					</div>
				</div>
				<div className="about-cards">
					<div className="about-cards-content">
						<h3>Our Mission</h3>
						<p>
							At the Medical Research Insights Hub, our mission is to empower
							the global medical community with accessible, reliable, and
							cutting-edge research insights. By fostering collaboration and
							providing data-driven resources, we aim to advance medical
							innovation and improve healthcare outcomes worldwide.
						</p>
					</div>
					<div className="aboutImagediv">
						<img src={image2} alt="" />
					</div>
				</div>
				<div className="about-cards lastcards">
					<div className="aboutImagediv">
						<img src={image1} alt="" />
					</div>
					<div className="about-cards-content">
						<p>
							We envision a world where every medical professional, researcher,
							and student has equal access to the knowledge and resources needed
							to make groundbreaking discoveries. Our future plans include
							expanding our database, integrating AI-driven research tools, and
							fostering international collaborations to accelerate advancements
							in healthcare and medicine.
						</p>
					</div>
				</div>
			</div>
			<Footer />
		</div>
	);
}
