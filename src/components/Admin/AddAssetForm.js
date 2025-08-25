import React, { useState } from "react";
import axios from "axios";

const collections = {
  "Inventory_DRISHTI_Any other Non - Consumable Item": [
    "Stock Entry Number", "Material Name", "Invoice Number & Date", "Name of Dealer/ Vendor/ Supplier",
    "Receiving Date of Material", "Total Qty.", "Price per unit (Including GST)", "Total Price", "Issued To"
  ],
  "Inventory_DRISHTI_Furniture": [
    "Stock Entry Number", "Material Name", "Invoice Number & Date", "Name of Dealer/ Vendor/ Supplier",
    "Receiving Date of Material", "Total Qty.", "Price per unit", "Total Price", "Issued To"
  ],
  "Inventory_DRISHTI_Laptop": [
    "Stock Entry Number", "Material Name", "Invoice Number & Date", "Name of Dealer/ Vendor/ Supplier",
    "Receiving Date of Material", "Total Qty.", "Price per unit", "Total Price", "Issued To", "Issue Date", "Remarks"
  ],
  "Inventory_DRISHTI_Mouse+Keyboard": [
    "Stock Entry Number", "Material Name", "Invoice Number & Date", "Name of Dealer/ Vendor/ Supplier",
    "Receiving Date of Material", "Total Qty.", "Price per unit (Including GST)", "Total Price", "Issued To", "Issue Date"
  ],
  "Inventory_DRISHTI_Others": [
    "Stock Entry Number", "Material Name", "Invoice Number & Date", "Name of Dealer/ Vendor/ Supplier",
    "Receiving Date of Material", "Total Qty.", "Price per unit (Including GST)", "Total Price", "Issued To", "Issue Date"
  ]
};

function AddAssetForm() {
  const [selectedCollection, setSelectedCollection] = useState("");
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSend = { ...formData, timestamp: new Date().toISOString(), addedBy: "Admin" };
    try {
      await axios.post(`https://assetmanagementbackend-pyo5.onrender.com/add-asset/${selectedCollection}`, dataToSend);
      alert("Asset added successfully!");
    } catch (error) {
      console.error("Error adding asset:", error);
      alert("Failed to add asset.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add New Asset</h2>
      <div className="mb-3">
        <label>Select Asset Type:</label>
        <select className="form-select" onChange={(e) => setSelectedCollection(e.target.value)}>
          <option value="">-- Select Collection --</option>
          {Object.keys(collections).map((col) => (
            <option key={col} value={col}>{col}</option>
          ))}
        </select>
      </div>
      {selectedCollection && (
        <form onSubmit={handleSubmit}>
          {collections[selectedCollection].map((field) => (
            <div className="mb-3" key={field}>
              <label>{field}:</label>
              <input
                type="text"
                className="form-control"
                name={field}
                onChange={handleChange}
              />
            </div>
          ))}
          <button type="submit" className="btn btn-primary">Add Asset</button>
        </form>
      )}
    </div>
  );
}

export default AddAssetForm;
