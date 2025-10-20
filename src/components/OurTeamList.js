import React from "react";
import profileImg from "../assets/Image/profile.png";

const OurTeamList = () => {
  const team = [
    { id: 1, name: "User 1", image: profileImg },
    { id: 2, name: "User 2", image: profileImg },
    { id: 3, name: "User 3", image: profileImg },
    { id: 4, name: "User 4", image: profileImg },
    { id: 5, name: "User 5", image: profileImg },
    { id: 6, name: "User 6", image: profileImg },
    { id: 7, name: "User 7", image: profileImg },
    { id: 8, name: "User 8", image: profileImg },
    { id: 9, name: "User 9", image: profileImg },
    { id: 10, name: "User 10", image: profileImg },
    { id: 11, name: "User 11", image: profileImg },
    { id: 12, name: "User 12", image: profileImg },
  ];

  return (
    <div className="container" style={{ background: "#f8f9fa", padding: "40px" }}>
      <h2 className="text-center mb-4 text-danger fw-bold">Meet Our Team</h2>
      <div className="row justify-content-center">
        {team.map((item) => (
          <div key={item.id} className="col-sm-6 col-md-4 col-lg-2 mb-4 text-center">
            <div
              className="card shadow-sm border-0"
              style={{ transition: "transform 0.3s", cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img
                src={item.image}
                alt={item.name}
                className="card-img-top mx-auto mt-3"
                style={{ height: "100px", width: "100px", borderRadius: "50%" }}
              />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeamList;
