// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// function ContactForm() {
  
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:8000/submit_message", formData);
//       setSubmitted(true);
//     } catch (error) {
//       console.error("Error submitting message:", error);
//     }
//   };
//   return (
//     <div className="content">
//       <div className="container">
//         <div className="row justify-content-center mt-5">
//           <div className="col-md-10">
//             <div className="row justify-content-center">
//               <div className="col-md-6">
//                 <h3 className="heading mb-4">Let's talk to Admin!</h3>
//                 <p><img src="/undraw-contact.svg" alt="Image" className="img-fluid" /></p>
//               </div>
//               <div className="col-md-6">
//                 {!submitted ? (
//                   <form className="mb-5" onSubmit={handleSubmit}>
//                     <input type="text" className="form-control mb-2" name="name" placeholder="Your name" onChange={handleChange} required />
//                     <input type="email" className="form-control mb-2" name="email" placeholder="Email" onChange={handleChange} required />
//                     <input type="text" className="form-control mb-2" name="subject" placeholder="Subject" onChange={handleChange} required />
//                     <textarea className="form-control mb-2" name="message" rows="5" placeholder="Write your message" onChange={handleChange} required></textarea>
//                     <button type="submit" className="btn btn-primary">Send</button>
//                   </form>
//                 ) : (
//                   <div className="alert alert-success">Your message was sent, thank you!</div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//     </div>
//   );

// }

// export default ContactForm
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Fetch user info from local storage or API
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")); // Retrieve user details
    if (storedUser) {
      setFormData((prevData) => ({
        ...prevData,
        name: storedUser.name,
        email: storedUser.email,
      }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://assetmanagementbackend-pyo5.onrender.com/submit_message", formData);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting message:", error);
    }
  };

  return (
    <div className="content">
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-10">
            <div className="row justify-content-center">
              <div className="col-md-6">
                <h3 className="heading mb-4">Let's talk to Admin!</h3>
                <p><img src="/undraw-contact.svg" alt="Image" className="img-fluid" /></p>
              </div>
              <div className="col-md-6">
                {!submitted ? (
                  <form className="mb-5" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      className="form-control mb-2"
                      name="name"
                      value={formData.name} // Auto-filled
                      onChange={handleChange}
                      readOnly // Prevent editing
                      required
                    />
                    <input
                      type="email"
                      className="form-control mb-2"
                      name="email"
                      value={formData.email} // Auto-filled
                      onChange={handleChange}
                      readOnly // Prevent editing
                      required
                    />
                    <input
                      type="text"
                      className="form-control mb-2"
                      name="subject"
                      placeholder="Subject"
                      onChange={handleChange}
                      required
                    />
                    <textarea
                      className="form-control mb-2"
                      name="message"
                      rows="5"
                      placeholder="Write your message"
                      onChange={handleChange}
                      required
                    ></textarea>
                    <button type="submit" className="btn btn-primary">Send</button>
                  </form>
                ) : (
                  <div className="alert alert-success">Your message was sent, thank you!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
