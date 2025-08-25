import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";

function ReturnAsset() {
  const [user, setUser] = useState(null);
  const [assets, setAssets] = useState([]);
  const navigate = useNavigate();
 

 
  return (
    <div className="card shadow mb-4">
    <div className="card-header py-3">
     <center>  <h6 className="m-0 font-weight-bold text-primary ">Returned Assets</h6>
     </center>  </div>
    <div className="card-body">
        <div className="text-center">
            <table className="table table-striped">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Asset Name</th>
                    <th scope="col">Category</th>
                    <th scope="col">Receiving Date of Asset</th>
                    <th scope="col">Returning Date of Asset</th>
                    <th scope="col">Stock Entry No:</th>
                    <th scope="col">Remarks</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                {/* {assets.length > 0 ? (
                assets.map((asset, index) => (
                  <tr key={index}>
                    <th scope="row">{index + 1}</th>
                    <td>{asset["Material Name"]}</td>
                    <td>{asset["Category"]}</td>
                    <td>{new Date(asset["Receiving Date of Material"]).toLocaleDateString()}</td>
                    <td>{new Date(asset["Returning Date of Material"]).toLocaleDateString()}</td>
                 <td>{asset["Stock Entry Number"]}</td>
                    <td>{asset["Remarks"]}</td>
                    <td>
                      <button className="btn btn-primary">Request again</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">No assets Returned.</td>
                </tr>
              )} */}
                </tbody>
              </table>
        </div>
      
    </div>
</div>
  )
}

export default ReturnAsset