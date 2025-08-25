
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Summary() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState("");
  const [formData, setFormData] = useState({});
  const [file, setFile] = useState(null);
  const [addedBy, setAddedBy] = useState("admin@example.com");

  const collections = {
    "Inventory_DRISHTI_Any other Non - Consumable Item": [
      "S. No.", "Stock Entry Number", "Material Name", "Invoice Number & Date",
      "Name of Dealer/ Vendor/ Supplier", "Receiving Date of Material", "Total Qty.",
      "Price per unit (Including GST)", "Total Price", "Issued To"
    ],
    "Inventory_DRISHTI_Furniture": [
      "S. No.", "Stock Entry Number", "Material Name", "Invoice Number & Date",
      "Name of Dealer/ Vendor/ Supplier", "Receiving Date of Material", "Total Qty.",
      "Price per unit", "Total Price", "Issued To"
    ],
    "Inventory_DRISHTI_Laptop": [
      "S. No.", "Stock Entry Number", "Material Name", "Invoice Number & Date",
      "Name of Dealer/ Vendor/ Supplier", "Receiving Date of Material", "Total Qty.",
      "Price per unit", "Total Price", "Issued To", "Issue Date", "Remarks"
    ],
    "Inventory_DRISHTI_Mouse+Keyboard": [
      "Stock Entry Number", "Material Name", "Invoice Number & Date",
      "Name of Dealer/ Vendor/ Supplier", "Receiving Date of Material", "Total Qty.",
      "Price per unit (Including GST)", "Total Price", "Issued To", "Issue Date"
    ],
    "Inventory_DRISHTI_Others": [
      "Stock Entry Number", "Material Name", "Invoice Number & Date",
      "Name of Dealer/ Vendor/ Supplier", "Receiving Date of Material", "Total Qty.",
      "Price per unit (Including GST)", "Total Price", "Issued To", "Issue Date"
    ],
  };

  useEffect(() => {
    axios.get("https://assetmanagementbackend-pyo5.onrender.com/get-summary")
      .then(response => {
        setSummary(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError("Failed to fetch summary");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const handleAddAsset = async () => {
    if (!selectedCollection || !Object.keys(formData).length) {
      toast.warning("Please select a collection and fill in the form!");
      return;
    }
    try {
      const response = await axios.post("https://assetmanagementbackend-pyo5.onrender.com/add-asset", {
        collection: selectedCollection,
        data: formData,
        added_by: addedBy,
      });
      if (response.status === 200) {
        toast.success("Asset added successfully!", { autoClose: 3000 });
        setIsModalOpen(false);
        setFormData({});
      }
    } catch (error) {
      console.error("Error adding asset:", error);
      toast.error("Error adding asset!");
    }
  };

  const handleFileUpload = (e) => setFile(e.target.files[0]);

  const handleFileSubmit = async () => {
    if (!file) {
      toast.warning("Please select a file first!");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await axios.post("https://assetmanagementbackend-pyo5.onrender.com/upload_excel", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.status === 200) {
        toast.success("File uploaded successfully!");
        setIsFileModalOpen(false);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Error uploading file!");
    }
  };

  return (
    <div className="container-fluid">
  <div className="d-flex justify-content-between align-items-center mb-4">
    <h1 className="h3 mb-0 text-gray-800">Dashboard</h1>
    <div>
      <button className="btn btn-sm btn-success shadow-sm mr-2" onClick={() => setIsModalOpen(true)}>
        + Add New Asset
      </button>
      <button className="btn btn-sm btn-primary shadow-sm" onClick={() => setIsFileModalOpen(true)}>
        Upload File
      </button>
    </div>
  </div>

  {/* Asset Summary Row */}
  <div className="row">
    <div className="col-xl-3 col-md-6 mb-4">
      <div className="card border-left-primary shadow h-100 py-2">
        <div className="card-body">
          <div className="row no-gutters align-items-center">
            <div className="col mr-2">
              <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                Total Assets
              </div>
              <div className="h5 mb-0 font-weight-bold text-gray-800">{summary.total_assets}</div>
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
                Available Assets
              </div>
              <div className="h5 mb-0 font-weight-bold text-gray-800">{summary.available_assets}</div>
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
                Assigned Assets
              </div>
              <div className="h5 mb-0 font-weight-bold text-gray-800">{summary.assigned_assets}</div>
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
                Under Maintenance
              </div>
              <div className="h5 mb-0 font-weight-bold text-gray-800">{summary.assets_in_maintenance}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* <div className="col-xl-3 col-md-6 mb-4">
      <div className="card border-left-primary shadow h-100 py-2">
        <div className="card-body">
          <div className="row no-gutters align-items-center">
            <div className="col mr-2">
              <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                Retired Assets
              </div>
              <div className="h5 mb-0 font-weight-bold text-gray-800">{summary.retired_assets}</div>
            </div>
          </div>
        </div>
      </div>
    </div> */}
  </div>

  {/* Category Summary Row */}
  {/* <h2 className="text-xl font-bold mt-6">Category Summary</h2>
  <div className="row">
    {Object.entries(summary.category_summary).map(([category, count]) => (
      <div key={category} className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                  {category}
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800">{count}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div> */}
<div className="h3 mb-0 text-gray-800 mb-4">Category wise Asset Distribution</div>
<div className="row">
  {Object.entries(summary.category_summary).map(([category, count], index) => (
    <div key={index} className="col-xl-3 col-md-6 mb-4 mb-4">
      <div className="card shadow-sm rounded-lg">
        <div className="card-body d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center w-100">
            {/* Icon for the category */}
            <div className="icon-circle bg-primary text-white p-3 mr-3">
              <i className="fas fa-box"></i>
            </div>
            <div className="w-100">
              <h5 className="text-xs font-weight-bold text-primary text-uppercase mb-1">{category.replace("Inventory_DRISHTI_", "")}</h5> {/* Remove Inventory DRISHTI prefix */}
              <div className="h4 font-weight-bold text-gray-800 text-truncate">{count}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>


  {/* Spending Summary Row */}
  {/* <h2 className="text-xl font-bold mt-6">Spending Summary</h2>
  <div className="row">
    {Object.entries(summary.total_spent_summary).map(([category, amount]) => (
      <div key={category} className="col-xl-3 col-md-6 mb-4">
        <div className="card border-left-primary shadow h-100 py-2">
          <div className="card-body">
            <div className="row no-gutters align-items-center">
              <div className="col mr-2">
                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                  {category}
                </div>
                <div className="h5 mb-0 font-weight-bold text-gray-800">₹{amount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div> */}

  {/* Add New Asset Modal */}
  <Modal show={isModalOpen} onHide={() => setIsModalOpen(false)} centered>
    <Modal.Header closeButton>
      <Modal.Title>Add New Asset</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <label>Select Collection:</label>
      <select className="form-control mb-3" onChange={(e) => setSelectedCollection(e.target.value)}>
        <option value="">-- Select Collection --</option>
        {Object.keys(collections).map((col, index) => (
          <option key={index} value={col}>{col}</option>
        ))}
      </select>
      {selectedCollection &&
        collections[selectedCollection].map((field, index) => (
          <div key={index} className="form-group">
            <label>{field}:</label>
            <input
              type="text"
              className="form-control"
              value={formData[field] || ""}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
            />
          </div>
        ))}
      <label>Added By:</label>
      <input type="text" className="form-control mb-3" value={addedBy} onChange={(e) => setAddedBy(e.target.value)} />
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={handleAddAsset}>Add Asset</Button>
    </Modal.Footer>
  </Modal>

  {/* File Upload Modal */}
  <Modal show={isFileModalOpen} onHide={() => setIsFileModalOpen(false)} centered>
    <Modal.Header closeButton>
      <Modal.Title>Upload Excel File</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="form-control" />
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={() => setIsFileModalOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={handleFileSubmit}>Upload</Button>
    </Modal.Footer>
  </Modal>

  <ToastContainer />
</div>

  );
}

export default Summary;
