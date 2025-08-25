import React, { useState, useEffect } from 'react'; // ✅ Import missing hooks
import axios from 'axios';
import {
  MDBPagination,
  MDBPaginationItem,
  MDBPaginationLink,
} from "mdb-react-ui-kit";

function AllAssets() {
  const [unassignedAssets, setUnassignedAssets] = useState([]); // ✅ Corrected state variable name

  useEffect(() => {
    fetchUnassignedAssets();
  }, []);

  const fetchUnassignedAssets = async () => {
    try {
      const response = await axios.get("https://assetmanagementbackend-pyo5.onrender.com/unassigned-assets");
      console.log("Unassigned Assets:", response.data.unassigned_assets);
      setUnassignedAssets(response.data.unassigned_assets || []); // ✅ Corrected state update function
    } catch (error) {
      console.error("Error fetching unassigned assets:", error);
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h6 className="m-0 font-weight-bold text-primary">List of Assets</h6>
      </div>
      <div className="card-body">
        <div className="text-center">
          <table className="table table-striped">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Asset Name</th>
                <th scope="col">Category</th>
                <th scope="col">Status</th>
                <th scope="col">Total Quantity</th>
                <th scope="col">Available Quantity</th>
                <th scope="col">Remarks</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {unassignedAssets.length > 0 ? (
                unassignedAssets.map((asset, index) => (
                  <tr key={index}>
                    <th scope="row">{index + 1}</th>
                    <td>{asset["Material Name"] || "Unknown"}</td>
                    <td>{asset["Category"] || "Unknown"}</td>
                    <td>{"Available"}</td>
                    <td>{asset["Total Qty."] || "N/A"}</td>
                    <td>{asset["Available Qty."] || "N/A"}</td>
                    <td>{asset["Remarks"] || "None"}</td>
                    <td>
                      <button className="btn btn-primary">Request</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">No assets available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AllAssets;
