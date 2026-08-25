import React from 'react';
import '../Styles/ForgotPassword.css';

function ForgotPassword() {
  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">

        <div className="forgot-password-header">
          <h1>Forgot Password</h1>
          <div className="heading-line"></div>
        </div>

        <form className="forgot-password-form">
          <div className="mb-4">
            <label className="form-label"> Email <span>*</span></label>
            <input type="email" className="form-control" placeholder="Enter your email"/>
          </div>

          <div className="mb-4">
            <label className="form-label"> New Password <span>*</span></label>
            <input type="password" className="form-control" placeholder="Enter new password"/>
          </div>

          <div className="mb-4">
            <label className="form-label"> Confirm Password <span>*</span></label>
            <input type="password" className="form-control" placeholder="Confirm new password"/>
          </div>

          <div className="forgot-password-button">
            <button type="submit" className="forgot-btn"> Update Password</button>
          </div>
        </form>

        <div className="back-to-login">
          <a href="#">Back to Login</a>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;