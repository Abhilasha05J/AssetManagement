// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// function MessageHistory({ email }) {
//   const [messages, setMessages] = useState([]);

//   useEffect(() => {
//     console.log("Received email in MessageHistory:", email);
//     if (email) {
//       axios.get(`http://localhost:8000/messages/${email}`)
//         .then((response) => {
//           console.log("Fetched messages:", response.data); // Debugging
//           if (Array.isArray(response.data)) {
//             setMessages(response.data);
//           } else {
//             console.error("Invalid response format:", response.data);
//           }
//         })
//         .catch((error) => {
//           console.error("Error fetching messages:", error);
//         });
//     } else {
//       console.log("Email is not provided yet.");
//     }
//   }, [email]);
  
  

//   return (
//     <div className="container mt-5">
//       <h2>Message History</h2>
//       {messages.length === 0 ? <p>No messages yet.</p> : (
//         messages.map((msg) => (
//           <div key={msg._id} className="card p-3 mb-3 shadow-sm">
//             <p><strong>Subject:</strong> {msg.subject}</p>
//             <p><strong>Message:</strong> {msg.message}</p>
//             <p><strong>Reply:</strong> {msg.reply ? msg.reply : "No reply yet"}</p>
//             <p><strong>Timestamp:</strong> {msg.timestamp ? new Date(msg.timestamp).toLocaleString() : "No timestamp available"}</p>
//             </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default MessageHistory;
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MessageHistory({ email }) {
  const [messages, setMessages] = useState([]);
  const [activeMessage, setActiveMessage] = useState(null); // Track opened messages

  useEffect(() => {
    console.log("Received email in MessageHistory:", email);
    if (email) {
      axios.get(`https://assetmanagementbackend-pyo5.onrender.com/messages/${email}`)
        .then((response) => {
          console.log("Fetched messages:", response.data);
          if (Array.isArray(response.data)) {
            setMessages(response.data);
          } else {
            console.error("Invalid response format:", response.data);
          }
        })
        .catch((error) => {
          console.error("Error fetching messages:", error);
        });
    } else {
      console.log("Email is not provided yet.");
    }
  }, [email]);

  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4">Message History</h2>

      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        messages.map((msg) => (
          <div key={msg._id} className="card shadow mb-3">
            {/* Card Header - Click to expand */}
            <a
              href={`#collapse-${msg._id}`}
              className="d-block card-header py-3 text-dark bg-light"
              data-bs-toggle="collapse"
              onClick={() => setActiveMessage(activeMessage === msg._id ? null : msg._id)}
            >
              <h6 className="m-0 font-weight-bold">{msg.subject}</h6>
            </a>

            {/* Collapsible Card Content */}
            <div className={`collapse ${activeMessage === msg._id ? "show" : ""}`} id={`collapse-${msg._id}`}>
              <div className="card-body">
                <p><strong>Message:</strong> {msg.message}</p>
                <p><strong>Reply:</strong> {msg.reply ? msg.reply : "No reply yet"}</p>
                <p><strong>Timestamp:</strong> {msg.timestamp ? new Date(msg.timestamp).toLocaleString() : "No timestamp available"}</p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MessageHistory;
