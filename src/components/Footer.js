import React from "react";
import {Link} from "react-router-dom";
const Footer=()=>{

    return (<div className="row">
        <div className="col-sm-4">
             <div className="text-center">
           
                <h2>Usefull links</h2>
            </div>
             <div className="text-center">
            <ul className="usefull-link">
                <li><Link to={'/'}>Link 1</Link></li>
                <li><Link to={'/'}>Link 2</Link></li>
                <li><Link to={'/'}>Link 3</Link></li>
                <li><Link to={'/'}>Link 4</Link></li>
                <li><Link to={'/'}>Link 5</Link></li>
            </ul>
        </div>
        </div>
         <div className="col-sm-4">
            <div className="text-center">
                <p style= {{fontWeight:'bold',marginTop:'10px'}}>Contact Information
        
                </p>
                <p>Blood Connect Foundation
123 Unity Avenue, Shivaji Nagar
Pune, Maharashtra – 411005
India</p>
<p>Email: support@bloodconnect.org</p>
<p>Mobile Number: +91 9853454372</p>
</div>

 </div>
 <div className="col-sm-4">
    <p style={{marginTop:'10px'}}>Join our mailing list to receive the latest updates on blood donation drives, health awareness events, and community stories. Be the first to know when we organize camps in your area — every message we send could inspire your next life-saving act!</p>
    <div className="form-group">
        <input type="email" className="form-control" placeholder="Enter Your Email"/>
    </div>
    <div className="form-group" style={{marginTop:'20px'}}>
        <button className="btn btn-danger">Subscribe</button>

    </div>
 </div>


    </div>)
}
export default Footer;