import React, { useState } from "react";

const AdminLoginPage = () => {
  const [formData, setFormData] = useState({
    adminId: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Admin ID:", formData.adminId);
    console.log("Password:", formData.password);
    alert("Admin login successful!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Admin ID:
            <input
              type="text"
              name="adminId"
              value={formData.adminId}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Password:
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <button type="submit" style={{ marginTop: "20px" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLoginPage;