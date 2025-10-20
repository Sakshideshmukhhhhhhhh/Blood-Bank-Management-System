import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bannerImage from "../assets/Image/banner.jpg";

const DonorRequest=()=>{
    return(<>
    <Header/>
    <div style={{background:'rgb(244,244,244)',paddingTop:'20px',paddingButtom:'20px'}}>
        <div className="container mt-4 mb-4">
            <div className="text-center">
                <h2>Become a Donor</h2>
            </div>
                <div class="card" style={{padding:"20px",margin:'10px'}}>
                    <div className="row">
                        <div className="col-sm-6">
                          <img src={bannerImage} alt="Donor Banner" style={{ width: "100%" }} />  
                        </div>
                        <div className="col-sm-6">
                            <div className="form-group ">
                                <label for="name">Name:</label>
                                <input type="text" placeholder="Enter your Name" className="form-control"/>

                            </div>
                            <div className="form-group mt-4">
                                <label for="name">email:</label>
                                <input type="email" placeholder="Enter your Email" className="form-control"/>
                                
                                <div className="form-group mt-4">
                                <label for="name">Mobile Number:</label>
                                <input type="text" placeholder="Enter your Mobile number" className="form-control"/>

                            </div>

                            </div>
                           <div className="form-group mt-4">
                                <label for="name">Mobile Number:</label>
                                <input type="text" placeholder="Enter your Mobile number" className="form-control"/>

                            </div>
                            <div className="form-group mt-4">
                                <label for="name">Remarks:</label>
                                <textarea className="form-control"></textarea>

                            </div>
                             <div className="form-group mt-4">
                                <button className="btn btn-danger">Submit Request</button>
                             </div>

                        


                        </div>
                     

                        

                     </div>
                    
                </div>

            
        </div>

    </div>
    <Footer/>

    
    
    </>)
}

export default DonorRequest;
