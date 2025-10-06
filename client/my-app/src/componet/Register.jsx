import React, { useState } from 'react'

const Register = ({handleCreateUser,setView}) => {
  const [createUser,setNewUser]=useState({
    username:"",
    email:"",
    password:""
  })
    const handleOnSubmit = (e)=>{

const { id, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      [id]: value,
    }));  }



   return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Register</h2>

        <form onSubmit={(e)=>handleCreateUser(e,createUser)}>
       
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">Username</label>
            <input type="text" className="form-control" id="username" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter your full name" required />
          </div>

        
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter email" required />
          </div>

        
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter password" required />
          </div>

        
          
          
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" id="terms" />
            <label className="form-check-label" htmlFor="terms">
              I agree to the <a href="#" className="text-decoration-none">Terms and Conditions</a>
            </label>
          </div>

         
          <button type="submit" className="btn btn-success w-100">Register</button>

        
          <p className="text-center mt-3">
            Already have an account? <a href="#" className="text-decoration-none" onClick={()=>setView("login")}>Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register