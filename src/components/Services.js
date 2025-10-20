import React from "react";
import helpImage from "../assets/Image/help.png"; // ✅ Correct import

const Services = () => {
  return (
    <div className="service-container">
      <div className="text-center">
         <h2 className="services-title">Our Services</h2>
      </div>
      <div className="row">

        <div className="col-sm-3 text-center service-card">
          <div className="card w-80" >
            <div className="text-center">
              <img className="card-img-top" src={helpImage} style={{height:'100px',width:'100px'}} alt="Help service"/>
            </div>
             
            <div className="card-body">
              <h5 className="card-title">Service 1</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center service-card">
          <div className="card w-80"  >
            <div className="text-center">
              <img className="card-img-top" src={helpImage} style={{height:'100px',width:'100px'}} alt="Help service"/>
            </div>
            <div className="card-body">
              <h5 className="card-title">Service 2</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center service-card">
          <div className="card w-80" >
            <div className="text-center">
              <img className="card-img-top" src={helpImage} style={{height:'100px',width:'100px'}} alt="Help service"/>
            </div>
            <div className="card-body">
              <h5 className="card-title">Service 3</h5>
            </div>
          </div>
        </div>

        <div className="col-sm-3 text-center service-card">
          <div className="card w-80">
           <div className="text-center">
              <img className="card-img-top" src={helpImage} style={{height:'100px',width:'100px'}} alt="Help service"/>
            </div>
            <div className="card-body">
              <h5 className="card-title">Service 4</h5>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
