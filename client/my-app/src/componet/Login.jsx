import React from 'react'
import { useState } from 'react';

const Login = ({handleSubmit,setView}) => {
    const [info, setinfo] = useState({
   username : "",
    email : "",
    password:"",

  });
 const handleOnSubmit = (e)=>{

const { id, value } = e.target;
    setinfo((prev) => ({
      ...prev,
      [id]: value,
    }));  }



  return (
 
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={(e)=>handleSubmit(e,info)}>

          <div className="mb-3">
            <label htmlFor="username" className="form-label">username</label>
            <input type="text" className="form-control" id="username" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter email" required />
          </div>

        
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter email" required />
          </div>

        
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" onChange={(e)=>handleOnSubmit(e)} placeholder="Enter password" required />
          </div>

        

          
          <button type="submit" className="btn btn-primary w-100">Login</button>

      
          <div className="mt-3 d-flex justify-content-between">
            <a href="#" className="text-decoration-none">Forgot password?</a>
            <a href="#" className="text-decoration-none"  onClick={()=>setView("Register")}>Sign up</a>
          </div>
        </form>
      </div>
    </div>
  );
  
}

export default Login