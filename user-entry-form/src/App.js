import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import AdminLoginPage from "./AdminLoginPage";
import UserRegistrationPage from "./UserRegistrationPage";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Welcome to the Application</h1>
        <div style={{ marginTop: "20px" }}>
          <button style={{ marginRight: "10px" }}>
            <Link to="/admin-login" style={{ textDecoration: "none", color: "inherit" }}>
              Go to Admin Login
            </Link>
          </button>
          <button>
            <Link to="/user-registration" style={{ textDecoration: "none", color: "inherit" }}>
              Go to User Registration
            </Link>
          </button>
        </div>
        <Routes>
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/user-registration" element={<UserRegistrationPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;