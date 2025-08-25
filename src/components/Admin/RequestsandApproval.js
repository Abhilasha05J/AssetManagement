// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function RequestsandApproval() {
//   const [messages, setMessages] = useState([]);
//   const [reply, setReply] = useState("");
//   const [activeMessage, setActiveMessage] = useState(null); // Track opened messages

//   useEffect(() => {
//     fetchMessages();
//   }, []);

//   const fetchMessages = async () => {
//     try {
//       const response = await axios.get("http://localhost:8000/messages");
//       setMessages(response.data);
//     } catch (error) {
//       console.error("Error fetching messages:", error);
//     }
//   };

//   const handleReply = async (messageId) => {
//     try {
//       await axios.post(`http://localhost:8000/reply/${messageId}`, { reply });
//       setReply("");
//       fetchMessages(); // Refresh messages after reply
//     } catch (error) {
//       console.error("Error sending reply:", error);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-primary mb-4">Employee Requests</h2>

//       {messages.length === 0 ? (
//         <p>No messages yet.</p>
//       ) : (
//         messages.map((msg) => (
//           <div key={msg._id} className="card shadow mb-3">
//             {/* Card Header - Employee Name */}
//             <a
//               href={`#collapse-${msg._id}`}
//               className="d-block card-header py-3 text-dark bg-light"
//               data-bs-toggle="collapse"
//               onClick={() => setActiveMessage(activeMessage === msg._id ? null : msg._id)}
//             >
//               <h6 className="m-0 font-weight-bold">{msg.name}</h6>
//             </a>

//             {/* Card Content - Collapsible */}
//             <div className={`collapse ${activeMessage === msg._id ? "show" : ""}`} id={`collapse-${msg._id}`}>
//               <div className="card-body">
//                 <p><strong>Email:</strong> {msg.email}</p>
//                 <p><strong>Subject:</strong> {msg.subject}</p>
//                 <p><strong>Message:</strong> {msg.message}</p>

//                 {msg.reply ? (
//                   <p><strong>Reply:</strong> {msg.reply}</p>
//                 ) : (
//                   <>
//                     <textarea
//                       className="form-control mb-2"
//                       placeholder="Type reply..."
//                       value={reply}
//                       onChange={(e) => setReply(e.target.value)}
//                     ></textarea>
//                     <button className="btn btn-success" onClick={() => handleReply(msg._id)}>Send Reply</button>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default RequestsandApproval;
import React, { useState, useEffect } from "react"; 
import axios from "axios";

function RequestsandApproval() {
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [activeMessage, setActiveMessage] = useState(null); // Track opened messages

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await axios.get("https://assetmanagementbackend-pyo5.onrender.com/messages");
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const handleReply = async (messageId) => {
    try {
      await axios.post(`https://assetmanagementbackend-pyo5.onrender.com/reply/${messageId}`, { reply });
      setReply("");
      fetchMessages(); // Refresh messages after reply
    } catch (error) {
      console.error("Error sending reply:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4">Employee Requests</h2>

      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        messages.map((msg) => (
          <div key={msg._id} className="card shadow mb-3">
            {/* Card Header - Employee Name */}
            <a
              href={`#collapse-${msg._id}`}
              className="d-block card-header py-3 text-dark bg-light"
              data-bs-toggle="collapse"
              onClick={() => setActiveMessage(activeMessage === msg._id ? null : msg._id)}
            >
              <h6 className="m-0 font-weight-bold">{msg.name}</h6>
            </a>

            {/* Collapsible Card Content */}
            <div className={`collapse ${activeMessage === msg._id ? "show" : ""}`} id={`collapse-${msg._id}`}>
              <div className="card-body">
                <p><strong>Email:</strong> {msg.email}</p>
                <p><strong>Subject:</strong> {msg.subject}</p>
                <p><strong>Message:</strong> {msg.message}</p>

                {/* Display Timestamp */}
                <p><strong>Timestamp:</strong> {msg.timestamp ? new Date(msg.timestamp).toLocaleString() : "No timestamp available"}</p>

                {msg.reply ? (
                  <p><strong>Reply:</strong> {msg.reply}</p>
                ) : (
                  <>
                    <textarea
                      className="form-control mb-2"
                      placeholder="Type reply..."
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                    ></textarea>
                    <button className="btn btn-success" onClick={() => handleReply(msg._id)}>Send Reply</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default RequestsandApproval;
