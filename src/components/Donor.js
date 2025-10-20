import React from "react";
import bannerImage from "../assets/Image/banner.jpg";
import {Link} from "react-router-dom";
const Donor = () => {
  return (
    <div className="row" style={{ marginTop: "20px", marginBottom: "20px" }}>
      <div className="col-sm-6">
        <div className="text-center">
          <h2 style={{ marginBottom: "20px", marginTop: "20px" }}>Become a Donor</h2>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: "80%" }}>
            <p>
              Becoming a blood donor is one of the simplest yet most powerful ways to make a difference. Every drop of blood you give can save a life, bringing hope to patients in need during emergencies, surgeries, and medical treatments. By joining our community of donors, you are choosing compassion, humanity, and responsibility. Your contribution doesn’t just help hospitals—it restores smiles, strengthens families, and builds a healthier society. Take the step today—because a small act of kindness from you can mean a lifetime for someone else. ❤️
            </p>
          </div>
        </div>
        <div className="text-center">
          <Link to={'/donor-request'} className="btn btn-danger" style={{ marginTop: "100px" }}>   Join Us </Link>
         
        </div>
      </div>
      <div className="col-sm-6">
        <img src={bannerImage} alt="Donor Banner" style={{ width: "100%" }} />
      </div>
    </div>
  );
};

export default Donor;
