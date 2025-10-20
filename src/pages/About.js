import React from "react";
import Header from "../components/Header";
import img1 from "../assets/Image/img1.webp";
import Footer from "../components/Footer";

const About=()=>{
    return(
    <>
    <Header/>
    <div className="text-center mt-4 mb-4">
        <h3>About-Our Blood Bank</h3>
    </div>
    <div className="container mt-4">
        <div className="row">
            <div className="col-sm-6">
                <h4>Description</h4>
                <p>Our Blood Bank Management System is designed to streamline and improve the process of blood donation and distribution. This platform enables donors to register and contribute blood efficiently, while hospitals and blood banks can manage inventory, track blood availability, and request donations when needed. Our goal is to save lives by ensuring that blood is accessible to patients in critical need, reducing delays, and improving overall healthcare support. Through this system, we aim to create a connected and responsible community of donors and medical institutions working together for a healthier future.</p>
                <p>In addition, the system provides real-time updates on blood stock levels, upcoming donation drives, and donor eligibility reminders, making the entire process more transparent and efficient. By leveraging technology, we aim to reduce shortages, improve response times during emergencies, and encourage a culture of regular blood donation. Together, this platform empowers communities to contribute to saving lives and strengthening healthcare support across the region.</p>
            </div>
        <div className="col-sm-6 text-center pt-4">
            <img src={img1} className="about-image"/>
        </div>
        </div>
        <div className="row mb-4">
            <div className="col-sm-12">
                <h4>Terms and Conditions</h4>
                <p>Acceptance
By using this platform, you agree to follow its rules and policies.

Use of Platform
Provide accurate information when registering. Misuse or false data is not allowed.

User Responsibility
Donors must meet eligibility requirements. Hospitals and blood banks must manage inventory responsibly.

Privacy
Your personal and medical information is kept confidential and used only for blood donation purposes.

Liability
This system is a management tool. Administrators are not responsible for medical complications. Use at your own risk.

Intellectual Property
All content and code belong to the developers and cannot be copied without permission.

Changes
Terms may be updated, so check periodically.</p>
            </div>
        </div>
    </div>
    <Footer/>

    </>
    );
}
export default About;