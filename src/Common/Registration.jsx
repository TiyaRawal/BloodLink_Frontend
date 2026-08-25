import React from 'react';
import '../Styles/Registration.css';
import Footer from './Footer';

function Registration() {
  return (
    <div className="registration-page">
      <div className="registration-card">
        <div className="registration-header">
          <h1>Registration Form</h1>
          <div className="heading-line"></div>
        </div>

        <form className="registration-form">

          <div className="row form-row">
            <label className="col-md-3 form-label">Full Name <span>*</span></label>

            <div className="col-md-9">
              <div className="row">
                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder="First Name"/>
                </div>

                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder="Mid Name"/>
                </div>

                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder="Last Name"/>
                </div>
              </div>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Email <span>*</span></label>

            <div className="col-md-9">
              <input type="email" className="form-control" placeholder="Enter Email"/>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Phone Number <span>*</span></label>

            <div className="col-md-9">
              <input type="tel" className="form-control" placeholder="Enter Phone"/>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Date Of Birth <span>*</span></label>

            <div className="col-md-9">
              <input type="date" className="form-control"/>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Gender <span>*</span></label>

            <div className="col-md-9">
              <select className="form-select">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Blood Group <span>*</span></label>

            <div className="col-md-9">
              <select className="form-select">
                <option>Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> State <span>*</span></label>

            <div className="col-md-9">
              <select className="form-select">
                <option>Select State</option>
                <option>Gujarat</option>
                <option>Maharashtra</option>
                <option>Rajasthan</option>
                <option>Delhi</option>
              </select>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> City <span>*</span></label>

            <div className="col-md-9">
              <select className="form-select">
                <option>Select City</option>
                <option>Ahmedabad</option>
                <option>Surat</option>
                <option>Vadodara</option>
                <option>Rajkot</option>
              </select>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Address <span>*</span></label>

            <div className="col-md-9">
              <textarea className="form-control" rows="3" placeholder="Enter Address"></textarea>
            </div>
          </div>

          <div className="row form-row">
            <label className="col-md-3 form-label"> Pincode <span>*</span></label>

            <div className="col-md-9">
              <input type="text" className="form-control" placeholder="Enter Pincode"/>
            </div>
          </div>

          <div className="register-button-row">
            <button type="submit" className="register-btn"> Sign Up </button>
          </div>
        </form>
      </div>
      <Footer/>
    </div>
    
  );
}

export default Registration;