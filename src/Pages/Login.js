// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';
// import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
// import axios from 'axios';

// const clientId = "341385747513-2sfisddh6l23vks2l45qfei0gbl1i73s.apps.googleusercontent.com"
// function Login({ onLoginSuccess }) {
//   const navigate = useNavigate();
//   const handleSuccess = async (response) => {
//     try {
//       const token = response.credential;
//       console.log("Google Token Received", token);

//       const payload = JSON.stringify({ token});
//       console.log("Payload Sent to Backend: ", payload);

//       const res = await axios.post("http://localhost:8000/auth/google", payload,
//         { headers: { "Content-Type": "application/json" } }
//       );
//       console.log("Response form Backend", res.data);
//       toast.success("Login Successfull");
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       navigate("/employeedashboard");
//       onLoginSuccess(res.data.user);
//     } catch (error) {
//       toast.error("Login failed!");
//       console.error("Error: ", error.response ? error.response.data : error);
//     }
//   };
//   const handleFailure = (error) => {
//     toast.error("Google Login Failed!");
//     console.error("Google Login Error:", error);
//   };

//   return (
//     <GoogleOAuthProvider clientId={clientId}>
//       <div className="min-vh-100 d-flex justify-content-center align-items-center">
//         <div className="p-5">
//           <div className="text-center">
//             <h1 className="h4 text-gray-900 mb-4">Welcome!</h1>
//           </div>
//           <form className="user">
           
//             <div className="btn btn-google btn-user btn-block mb-3">
//               <GoogleLogin
//                onSuccess={(credentialResponse) => {
//                 console.log("Google Login Success:", credentialResponse);
//                 handleSuccess(credentialResponse);
//                }}
//                onError={() => {
//                 console.error("Login Failed");
//                 toast.error("Google Login Failed");
//                }}
//                />
//             </div>

//             <div id="titleHelp" className="text-center">Use Email Id associated with DRISHTI</div>



//           </form>
//           <ToastContainer />
//         </div>
//       </div>
//     </GoogleOAuthProvider>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import axios from 'axios';

const clientId = "341385747513-2sfisddh6l23vks2l45qfei0gbl1i73s.apps.googleusercontent.com"

function Login({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSuccess = async (response) => {
    setIsLoading(true);
    try {
      const token = response.credential;
      console.log("Google Token Received", token);

      const payload = JSON.stringify({ token });
      console.log("Payload Sent to Backend: ", payload);

      const res = await axios.post("https://assetmanagementbackend-pyo5.onrender.com/auth/google", payload,
        { headers: { "Content-Type": "application/json" } }
      );
      console.log("Response from Backend", res.data);
      toast.success("Login Successful! 🎉");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/employeedashboard");
      onLoginSuccess(res.data.user);
    } catch (error) {
      toast.error("Login failed!");
      console.error("Error: ", error.response ? error.response.data : error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFailure = (error) => {
    toast.error("Google Login Failed!");
    console.error("Google Login Error:", error);
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      {/* Enhanced UI with Tailwind Classes */}
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #fdf2f8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        position: 'relative'
      }}>
        {/* Animated Background Shapes */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            top: '40px',
            left: '40px',
            width: '288px',
            height: '288px',
            backgroundColor: 'rgba(147, 197, 253, 0.3)',
            borderRadius: '50%',
            filter: 'blur(64px)',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}></div>
          <div style={{
            position: 'absolute',
            top: '80px',
            right: '40px',
            width: '288px',
            height: '288px',
            backgroundColor: 'rgba(196, 181, 253, 0.3)',
            borderRadius: '50%',
            filter: 'blur(64px)',
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 1s'
          }}></div>
        </div>

        {/* Main Login Card */}
        <div style={{
          position: 'relative',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          borderRadius: '24px',
          padding: '3rem',
          maxWidth: '448px',
          width: '100%',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          transition: 'all 0.3s ease'
        }}>
          {/* Header Section */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {/* Logo/Icon */}
            <div style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.3s ease'
            }}>
              <svg style={{ width: '40px', height: '40px', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            
            <h1 style={{
              fontSize: '1.875rem',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '0.5rem',
              background: 'linear-gradient(to right, #2563eb, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Welcome Back!
            </h1>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              Sign in to access your dashboard
            </p>
          </div>

          {/* Login Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Google Login Section */}
            <div style={{ position: 'relative' }}>
              <div style={{
                background: 'linear-gradient(to right, #dbeafe, #fdf4ff)',
                padding: '1rem',
                borderRadius: '16px',
                border: '2px dashed #d1d5db',
                transition: 'all 0.3s ease',
                opacity: isLoading ? 0.5 : 1,
                pointerEvents: isLoading ? 'none' : 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      console.log("Google Login Success:", credentialResponse);
                      handleSuccess(credentialResponse);
                    }}
                    onError={() => {
                      console.error("Login Failed");
                      toast.error("Google Login Failed");
                    }}
                    theme="outline"
                    size="large"
                    width={280}
                  />
                </div>
              </div>
              
              {/* Loading Overlay */}
              {isLoading && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      border: '2px solid #e5e7eb',
                      borderTop: '2px solid #3b82f6',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    <span style={{ color: '#6b7280' }}>Signing you in...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Help Text */}
            <div style={{
              backgroundColor: '#fef3c7',
              border: '1px solid #f59e0b',
              borderRadius: '12px',
              padding: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <svg style={{ width: '20px', height: '20px', color: '#d97706', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p style={{ color: '#92400e', fontSize: '0.875rem', fontWeight: '500', margin: 0 }}>
                  Use your email ID associated with DRISHTI
                </p>
              </div>
            </div>

            {/* Security Badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: '#6b7280',
              fontSize: '0.75rem'
            }}>
              <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Secured by Google OAuth</span>
            </div>
          </div>
        </div>

        {/* Enhanced Toast Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />

        {/* Add keyframes for animations */}
        <style jsx>{`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
          
          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    </GoogleOAuthProvider>
  );
}

export default Login;