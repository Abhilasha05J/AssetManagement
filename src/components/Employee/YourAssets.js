import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";

function YourAssets() {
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
      
      console.log("Full API Response:", response.data); // Debugging
      
      if (response.data) {
        console.log("Employee Data:", response.data.employee);
        console.log("Assigned Assets:", response.data.assigned_assets);
      }
  
      setUser(response.data.employee);
      setAssets(response.data.assigned_assets || []); // Ensure it's an array
    } catch (error) {
      console.error("Error fetching employee and asset data:", error);
    }
  };
  
  return (
    <div className="card shadow mb-4">
    <div className="card-header py-3">
     <center> <h6 className="m-0 font-weight-bold text-primary">Your Assets</h6></center>  
    </div>
    <div className="card-body">
        <div className="text-center">
            <table className="table table-striped">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Asset Name</th>
                    <th scope="col">Category</th>
                    <th scope="col">Issue Date</th>
                    <th scope="col">Stock Entry No:</th>
                    <th scope="col">Remarks</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                {assets.length > 0 ? (
                assets.map((asset, index) => (
                  <tr key={index}>
                    <th scope="row">{index + 1}</th>
                    <td>{asset["Material Name"]}</td>
                    <td>{asset["Category"]}</td>
                    <td>{asset["Issue Date"] ? asset["Issue Date"] : "N/A"}</td>
                    <td>{asset["Stock Entry Number"]}</td>
                    <td>{asset["Remarks"]}</td>
                    <td>
                      <button className="btn btn-primary">Return</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">No assets assigned.</td>
                </tr>
              )}
                </tbody>
              </table>
        </div>
      
    </div>
</div>
  )
}

export default YourAssets