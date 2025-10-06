import React from "react";

const AfterCreate = ({ setView }) => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg text-center p-5" style={{ maxWidth: "500px" }}>
        <h1 className="text-success mb-4">
          ✅ Register Successfully!
        </h1>
        <p className="text-muted mb-4">
          Your account has been created successfully. You can now log in to continue.
        </p>
        <button
          className="btn btn-primary w-100"
          onClick={() => setView("login")}
        >
          🏠 Back To Login
        </button>
      </div>
    </div>
  );
};

export default AfterCreate;
