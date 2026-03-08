import React from 'react'
import './Wcu.css'; // Assuming you have a CSS file for styling

export default function Wcu() {
return (
    <div>
        <div className="main">
            <div className="startt">
                <div className="content">
                    <p>Why Choose Us</p>
                    <h1 style={{fontSize:'40px'}}>Exceptional HVAC Solutions for Every <br /> Space</h1>
                </div>
            </div>
            <div className="centerr">
                <div className="one">
                    <h2 style={{fontWeight: 'bold', fontSize: '24px', marginBottom: '8px'}}>Certified Technicians</h2>
                    <hr style={{width: '40px', border: '1px solid #ccc', margin: '12px auto'}} />
                    <p style={{color: '#888', fontSize: '16px', lineHeight: '1.6'}}>
                        Our team is made up of certified HVAC experts. We ensure high-quality service through continuous training and adherence to industry standards for maximum reliability.
                    </p>
                </div>
                <div className="two">
                    <h2 style={{fontWeight: 'bold', fontSize: '24px', marginBottom: '8px'}}>Energy Efficiency</h2>
                    <hr style={{width: '40px', border: '1px solid #ccc', margin: '12px auto'}} />
                    <p style={{color: '#888', fontSize: '16px', lineHeight: '1.6', textAlign: 'center'}}>
                        We prioritize energy-efficient solutions that not only reduce your utility bills but also contribute to a healthier environment. Save money while staying comfortable!
                    </p>
                </div>
                <div className="three">
                    <h2 style={{fontWeight: 'bold', fontSize: '24px', marginBottom: '8px', textAlign: 'center'}}>Customer Satisfaction</h2>
                    <hr style={{width: '40px', border: '1px solid #ccc', margin: '12px auto'}} />
                    <p style={{color: '#888', fontSize: '16px', lineHeight: '1.6', textAlign: 'center'}}>
                        Your comfort is our top priority. We go above and beyond to ensure you receive the best service possible, fostering long-term relationships based on trust and satisfaction.
                    </p>
                </div>
            </div>
            <div className="endd">
                <div className="service-info" style={{textAlign: 'center', marginTop: '40px'}}>
                    <p style={{color: '#6bb187', fontWeight: 'bold', fontSize: '18px', marginBottom: '8px'}}>
                        Efficient Climate Control Services
                    </p>
                    <h2 style={{fontWeight: 'bold', fontSize: '28px', marginBottom: '12px'}}>
                        Swift and Reliable Service Options
                    </h2>
                    <p style={{color: '#888', fontSize: '16px', marginBottom: '24px', width:'70%', margin: '0 auto'}}>
                        At Cool Care Experts, we understand the urgency of your air conditioning needs. Our quick service options ensure that you receive prompt attention and expert solutions, keeping your spaces comfortable and inviting at all times.
                    </p>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '22px', fontWeight: 'bold'}}>
                        <span style={{color: '#6bb187', fontSize: '28px'}}>&#128222;</span>
                        <span style={{fontWeight: 'bold'}}>71235406</span>
                    </div>
                </div>
            </div>

            <div className="black">
                <div className="starttt">
                    <div className="contenttt">
                        <p style={{color: '#fff', fontWeight: 'bold', fontSize: '16px', marginBottom: '12px'}}>
                            Comprehensive HVAC Solutions
                        </p>
                        <h1 style={{color: '#fff', fontWeight: 'bold', fontSize: '42px', marginBottom: '18px', lineHeight: '1.1'}}>
                            Explore Our Range of Air Conditioning Services
                        </h1>
                        <p style={{color: '#fff', fontSize: '16px', marginBottom: '28px'}}>
                            Expert installation, repair, and maintenance for optimal climate control and energy efficiency.
                        </p>
                        <button style={{
                            background: '#fff',
                            color: '#111',
                            fontWeight: 'bold',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '14px 32px',
                            fontSize: '16px',
                            cursor: 'pointer'
                        }}>
                            ALL SERVICES
                        </button>
                    </div>
                </div>
                <div className="enddd">
                    <div className="onee">
                        <h2 style={{fontWeight: 'bold', fontSize: '22px', marginBottom: '8px'}}>Installation Services</h2>
                        <p style={{color: '#bdbdbd', fontSize: '15px', marginTop: '0'}}>
                            Our installation services ensure your HVAC system is set up perfectly for optimal performance and energy savings.
                        </p>
                    </div>
                    <div className="twoo">
                        <h2 style={{fontWeight: 'bold', fontSize: '22px', marginBottom: '8px'}}>Repair Services</h2>
                        <p style={{color: '#bdbdbd', fontSize: '15px', marginTop: '0'}}>
                            We provide quick and reliable repair services to restore your HVAC system's efficiency and comfort without delay.
                        </p>
                    </div>
                    <div className="threee">
                        <h2 style={{fontWeight: 'bold', fontSize: '22px', marginBottom: '8px'}}>Maintenance Plans</h2>
                        <p style={{color: '#bdbdbd', fontSize: '15px', marginTop: '0'}}>
                            Our maintenance plans are designed to keep your HVAC system running smoothly and effectively all year round.
                        </p>
                    </div>
                </div>
            </div>


        </div>
    </div>
)
}
