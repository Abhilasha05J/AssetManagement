import React, { useEffect, useState } from "react";
import axios from "axios";

function Employees() {
  const [employees, setEmployees] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployeesWithAssets();
  }, []);

  const fetchEmployeesWithAssets = async () => {
    try {
      const response = await axios.get("https://assetmanagementbackend-pyo5.onrender.com/employees-with-assets");
      setEmployees(response.data.employees || {});
      setLoading(false);
    } catch (error) {
      console.error("Error fetching employees:", error);
      setError("Failed to load employees.");
      setLoading(false);
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h6 className="m-0 font-weight-bold text-primary">List of Employees & Their Assets</h6>
      </div>
      <div className="card-body">
        {loading ? (
          <p className="text-center">Loading employees...</p>
        ) : error ? (
          <p className="text-danger text-center">{error}</p>
        ) : Object.keys(employees).length > 0 ? (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Employee Name</th>
                <th>Stock Entry Number</th>
                <th>Material Name</th>
                <th>Issue Date</th>
                <th>Remarks</th>
                <th>Collection</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(employees).map(([employee, assets], index) =>
                assets.map((asset, assetIndex) => (
                  <tr key={`${index}-${assetIndex}`}>
                    {assetIndex === 0 ? (
                      <th rowSpan={assets.length} scope="row">
                        {index + 1}
                      </th>
                    ) : null}
                    {assetIndex === 0 ? <td rowSpan={assets.length}>{employee}</td> : null}
                    <td>{asset["Stock Entry Number"] || "N/A"}</td>
                    <td>{asset["Material Name"] || "N/A"}</td>
                    <td>{asset["Issue Date"] || "N/A"}</td>
                    <td>{asset["Remarks"] || "None"}</td>
                    <td>{asset["collection"] || "N/A"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        ) : (
          <p className="text-center">No employees with assigned assets.</p>
        )}
      </div>
    </div>
  );
}

export default Employees;
