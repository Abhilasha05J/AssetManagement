import React, { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
function Overview() {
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

      setUser(response.data.employee); // Store complete employee data
      setAssets(response.data.assigned_assets); // Store assigned assets

    } catch (error) {
      console.error("Error fetching employee and asset data:", error);
    }
  };
  return (
    <div className="container-fluid">
    <div className="row">
      <div className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                Available Assets
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800"></div>
              </div>
              </div>
          </div>
        </div>
      </div>
      <div className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                Your Assets
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800"></div>
              </div>
             </div>
          </div>
        </div>
      </div>
      <div className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                 Request status
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800"></div>
              </div>
             </div>
          </div>
        </div>
      </div>
      <div className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                 Updates
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h3 className="mt-3">Employee Details</h3>
          <div className="card p-3 mb-3 mt-4 shadow-sm border-bottom-primary">
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Role:</strong> {user?.role}</p>
            <p><strong>Joining Date:</strong> {new Date(user?.created_at).toLocaleDateString()}</p>
          </div>

          <h3 className="mt-4">Assigned Assets</h3>
          <div className="row">
            {assets.length > 0 ? (
              assets.map((asset, index) => (
                <div key={index} className="col-md-4">
                  <div className="card p-3 mb-3 shadow-sm border-bottom-primary shadow">
                    <h5>{asset["Material Name"]}</h5>
                    <p><strong>Stock Entry No:</strong> {asset["Stock Entry Number"]}</p>
                    <p><strong>Issued Date:</strong> {new Date(asset["Issue Date"])? asset["Issue Date"] : "N/A"}</p>
                    <p><strong>Remarks:</strong> {asset["Remarks"]? asset["Remarks"] : "N/A"}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No assets assigned.</p>
            )}
          </div>

  </div>
  )
}

export default Overview