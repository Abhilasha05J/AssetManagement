import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  MDBPagination,
  MDBPaginationItem,
  MDBPaginationLink,
} from "mdb-react-ui-kit";
import { Api } from '@mui/icons-material';

function Assets() {
  const [assets, setAssets] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const filters = [
    "all",
    "Inventory_DRISHTI_Any other Non - Consumable Item",
    "Inventory_DRISHTI_Furniture",
    "Inventory_DRISHTI_Laptop",
    "Inventory_DRISHTI_Mouse+Keyboard",
    "Inventory_DRISHTI_Others",
  ];
  useEffect(() => {
    // const fetchAssets = async () => {
    //   try {
    //     const response = await axios.get(`http://localhost:8000/get-all-assets?page=${page}&limit=${limit}`);
    //     console.log("API Response:", response.data);

    //     if (response.data && Array.isArray(response.data.assets)) {
    //       setAssets(response.data.assets);
    //     } else {
    //       setAssets([]); // Ensure assets is always an array
    //     }

    //     // Ensure totalPages is set correctly
    //     setTotalPages(response.data.total_pages || 1);
    //   } catch (error) {
    //     console.error("Error fetching assets:", error);
    //     setAssets([]);
    //   }
    // };
    const fetchAssets = async () => {
      try {
        console.log(`Fetching assets for filter: ${selectedFilter}`); // Debugging
        const response = await axios.get(`https://assetmanagementbackend-pyo5.onrender.com/get-all-assets?page=${page}&limit=${limit}&collection=${selectedFilter}`);
        console.log("API Response:", response.data); // Check response
    
        if (response.data && Array.isArray(response.data.assets)) {
          setAssets(response.data.assets);
        } else {
          setAssets([]); // Ensure assets is always an array
        }
    
        setTotalPages(response.data.total_pages || 1);
      } catch (error) {
        console.error("Error fetching assets:", error);
        setAssets([]);
      }
    };
    
    fetchAssets();
  }, [page, limit,selectedFilter]);

  return (
    <div>
      <div className="card shadow mb-4">
        <div className="card-header py-3 d-flex justify-content-between align-items-center position-relative">
          <h6 className="m-0 font-weight-bold text-primary position-absolute start-50 translate-middle-x">
            List of Assets
          </h6>
        </div>
        <div className="d-flex flex-wrap gap-2 p-3">
          {filters.map((filter, index) => (
            <button
              key={index}
              className={`btn ${selectedFilter === filter ? "btn-primary" : "btn-outline-primary btn-sm"}`}
              onClick={() => {
                setSelectedFilter(filter);
                setPage(1);
              }}
            >
              {filter === "all" ? "All" : filter.replace("Inventory_DRISHTI_", "")}
            </button>
          ))}
            <div className="d-flex align-items-center ms-auto">
            <label className="me-2 fw-bold text-primary">Items per page:</label>
            <select
  className="form-select w-auto"
  value={limit}
  onChange={(e) => {
    setLimit(Number(e.target.value));
    setPage(1);
  }}
>
  <option value="50">50</option>
  <option value="100">100</option>
  <option value="200">200</option>
  <option value="400">400</option>
  <option value="500">500</option>
</select>
          </div>
        </div>
        <div className="card-body">
          <div className="text-center">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Stock Entry Number</th>
                  <th>Material Name</th>
                  <th>Invoice Number & Date</th>
                  <th>Name of Dealer/Vendor/Supplier</th>
                  <th>Receiving Date of Material</th>
                  <th>Total Quantity</th>
                  <th>Price per Unit</th>
                  <th>Total Price</th>
                  <th>Issued To</th>
                  <th>Issue Date</th>
                  <th>Remarks</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {(assets || []).length > 0 ? (
                  assets.map((asset, index) => (
                    <tr key={index}>
                      <td>{(page - 1) * limit + index + 1}</td>
                      <td>{asset["Stock Entry Number"] || "N/A"}</td>
                      <td>{asset["Material Name"] || "N/A"}</td>
                      <td>{asset["Invoice Number & Date"] || "N/A"}</td>
                      <td>{asset["Name of Dealer/ Vendor/ Supplier"] || "N/A"}</td>
                      <td>{asset["Receiving Date of Material"] || "N/A"}</td>
                      <td>{asset["Total Qty"] || 0}</td>
                      <td>{asset["Price per unit"] || 0}</td>
                      <td>{asset["Total Price"] || 0}</td>
                      <td>{asset["Issued To"] || "N/A"}</td>
                      <td>{asset["Issue Date"] || "N/A"}</td>
                      <td>{asset["Remarks"] || "N/A"}</td>
                      <td>{asset.category || "N/A"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="13" className="text-center">No Data Found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <nav aria-label="Page navigation" className="d-flex justify-content-center mt-3">
            <MDBPagination circle className="mb-0">
              <MDBPaginationItem disabled={page === 1}>
                <MDBPaginationLink onClick={() => setPage(page - 1)}>
                  Previous
                </MDBPaginationLink>
              </MDBPaginationItem>

              {[...Array(totalPages)].map((_, index) => (
                <MDBPaginationItem key={index} active={page === index + 1}>
                  <MDBPaginationLink onClick={() => setPage(index + 1)}>
                    {index + 1}
                  </MDBPaginationLink>
                </MDBPaginationItem>
              ))}

              <MDBPaginationItem disabled={page === totalPages}>
                <MDBPaginationLink onClick={() => setPage(page + 1)}>
                  Next
                </MDBPaginationLink>
              </MDBPaginationItem>
            </MDBPagination>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Assets;

















