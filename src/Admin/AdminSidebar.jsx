import React from 'react';
import '../Styles/AdminSidebar.css';

function AdminSidebar() {
  return (
    <div className="admin-sidebar">

      <div className="admin-sidebar-header">
        <h2>Admin Panel</h2>
      </div>

      <div className="accordion accordion-flush">

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-home"></i> Dashboard </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-tint"></i> Blood Stock </a>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#usersMenu">
              <i className="fas fa-users"></i> Users </button>
          </h2>

          <div id="usersMenu" className="accordion-collapse collapse">
            <div className="accordion-body">
              <a href="#">Donors</a>
              <a href="#">Patients</a>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-hand-holding-medical"></i> Blood Requests </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-hand-holding-heart"></i> Blood Donations</a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-hospital"></i> Hospitals </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-calendar-alt"></i> Blood Camps </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-chart-bar"></i> Reports </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-cog"></i> Settings </a>
        </div>

        <div className="accordion-item">
          <a href="#" className="admin-menu-link"> <i className="fas fa-sign-out-alt"></i> Logout </a>
        </div>

      </div>
    </div>
  );
}

export default AdminSidebar;