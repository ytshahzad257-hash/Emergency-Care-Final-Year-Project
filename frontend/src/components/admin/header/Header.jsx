import React from "react";
import "./header.css";
export default function Header({ title, para }) {
	return (
		<div className="header-banner">
			<div className="header-banner-content">
				<h2>{title}</h2>
				<p>{para}</p>
			</div>
		</div>
	);
}
