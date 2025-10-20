import React from "react";
import Header from "../components/Header";
import { Button } from "bootstrap";
const Contact=()=>{
    return(<>
    <Header/>
    <div className="container">
        <div className="text-center mt-4"><h2>Connect With Us</h2></div>

        <div className="row contact-container">
            <div className="col-sm-6">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.5239945000867!2d73.89248230000003!3d18.505208400000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1cbd8e1e9af%3A0xbd81fed21137114e!2sBlood%20Bank%2C%20AFMC!5e0!3m2!1sen!2sin!4v1760034429133!5m2!1sen!2sin" width="600" height="450"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                <p className="mt-4"><b>Address:</b>123 Unity Avenue, Shivaji Nagar
Pune, Maharashtra – 411005
India</p>
<p><b>Phone number:</b>+91 9853454372</p>
<p><b>Email:</b>support@bloodconnect.org</p>
            </div>
            <div className="col-sm-6">
                <div className="form-group mt-4">
                    <label for="name">Name:</label>
                    <input type="text" className="form-control"/>

                </div>
                <div className="form-group mt-4">
                    <label for="name">Email:</label>
                    <input type="email" className="form-control"/>

                </div>
                <div className="form-group mt-4">
                    <label for="name">Mobile number:</label>
                    <input type="text" className="form-control"/>

                </div>
                <div className="form-group mt-4 mb-4">
                    <label for="name">Message:</label>
                    <textarea className="form-control"></textarea>
                </div>
              <div className="form-group mt-4">
                <button className="btn btn-danger">Submit</button>
                
                </div>  
            </div>

        </div>

    </div>
   
    </>
    );
}
export default Contact;