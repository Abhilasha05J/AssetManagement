import React, { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import Overview from "../components/Employee/Overview";
import ContactForm from "../components/Employee/ContactForm";
import AllAssets from "../components/Employee/AllAssets";
import YourAssets from "../components/Employee/YourAssets";
import ReturnAsset from "../components/Employee/ReturnAsset";
import MessageHistory from "../components/Employee/MessageHistory";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
function EmployeeDashboard() {
  const [activeComponent, setActiveComponent] = useState("overview");
  const [user, setUser] = useState(null);
  const [assets, setAssets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      fetchEmployeeDetails(userData.email);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchEmployeeDetails = async (email) => {
    try {
      const response = await axios.get(`https://assetmanagementbackend-pyo5.onrender.com/employee/${email}`);
      if (response.data.employee) {
      setUser(response.data.employee); // Store complete employee data
      setAssets(response.data.assigned_assets); // Store assigned assets
      console.log("User set successfully:", response.data.employee);
    } else {
      console.warn("No employee data found for this email.");
    }}catch (error) {
      console.error("Error fetching employee and asset data:", error);
    }
  };
  const handleLogout = () => {
    // Remove the token and user from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("token_expiry");
  
    // Redirect to login page
    toast.success("Logged out successfully!");
    navigate('/login');
  };
  //conditional rendering

  const renderComponent = () => {
    switch (activeComponent) {
      case "allassets":
        return <AllAssets />;
      case "yourassets":
        return <YourAssets />;
      case "contactform":
        return <ContactForm email={user?.email}/>;
      case "returnasset":
        return <ReturnAsset />;
      case "messagehistory":
        return <MessageHistory email={user?.email}/>;
      default:
        return <Overview />;
    }
  }
  return (
    <div id="wrapper">
      {/* Sidebar */}
      <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
        <Link className="sidebar-brand d-flex align-items-center justify-content-center" Link to="/employeedashboard" onClick={() => setActiveComponent("overview")}>
          <div className="sidebar-brand-icon rotate-n-15">
            <i className="fas fa-laugh-wink"></i>
          </div>
          <div className="sidebar-brand-text mx-3">Dashboard</div>
        </Link>
        <hr className="sidebar-divider my-0" />
        <hr className="sidebar-divider" />
        <li className="nav-item active">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("overview")}>
            <i className="fas fa-fw fa-tachometer-alt"></i>
            <span>Overview</span>
          </button>
        </li>

        <li className="nav-item">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("allassets")}>
            <i className="fas fa-fw fa-table"></i>
            <span>All Assets</span>
          </button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("yourassets")}>
            <i className="fas fa-fw fa-user"></i>
            <span>Your Assets</span>
          </button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("contactform")}>
            <i className="fas fa-fw fa-envelope"></i>
            <span>Contact Form</span>
          </button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("messagehistory")}>
          <i class="fas fa-history"></i>
            <span>Message History</span>
          </button>
        </li>
        <li className="nav-item">
          <button className="nav-link btn btn-link" onClick={() => setActiveComponent("returnasset")}>
            <i className="fas fa-fw fa-wrench"></i>
            <span>Returned Assets</span>
          </button>
        </li>
        <li className="nav-item">
  <button className="nav-link btn btn-link" onClick={handleLogout}>
    <i className="fas fa-fw fa-sign-out-alt"></i>
    <span>Logout</span>
  </button>
</li>
      </ul>
      {/* End of Sidebar */}

      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          {/* Topbar */}
          
          <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item dropdown no-arrow">
                {user && (
                  <div className="nav-link dropdown-toggle">
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                      {user.name} ({user.role}) 
                    </span>
                    <img className="img-profile rounded-circle"
                      src="profileImage.jpg"
                      alt="User"
                      width="40" height="40" />
                  </div>
                )}
              </li>
            </ul>
          </nav>
          {/* End of Topbar */}
          {/* Page Content */}
          {renderComponent()}
        </div>
        {/* Footer */}
        <footer className="sticky-footer bg-white">
          <div className="container my-auto">
            <div className="copyright text-center my-auto">
              <span>Copyright &copy; Your Company</span>
            </div>
          </div>
        </footer>
      </div>
      <ToastContainer />
    </div>
  );
}

export default EmployeeDashboard;
