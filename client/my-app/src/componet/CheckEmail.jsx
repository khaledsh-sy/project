import React, { useState } from "react";

export default function App({checkbreaches,breaches}) {
  const[email,setEmail]=useState(null)



  
  return (
    <div className="bg-secondary min-vh-100 text-light" style={{ fontFamily: "Segoe UI, sans-serif" }}>
      
      
      <div className="d-flex flex-column align-items-center justify-content-center text-center py-5">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjUVT7WKdbnD1ZCfkpqi5GNEogSHRjS6mlIfPovlfQkWiChzzkw7O_GHQlChsGaSYrwys&usqp=CAU"
          alt="Have I Been Pwned"
          className="mb-4"
          style={{ width: "180px" }}
        />
        <h1 className="fw-bold mb-3">Do My Email Is Leaked?</h1>
        <p className="text-light mb-4" style={{ maxWidth: "480px" }}>
          Enter your email address to check if it appears in any known data breaches.
        </p>
        <div className="input-group mb-3" style={{ maxWidth: "480px" }}>
          <input
            type="email"
            className="form-control form-control-lg"
            id="email"
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Enter your email..."
            aria-label="Email"
          />
          <button className="btn btn-primary btn-lg" type="button" onClick={()=>checkbreaches(email)}>
            Check Now
          </button>
        </div>
        <div
          className="alert alert-info mt-3 w-100 mx-auto"
          role="alert"
          style={{ maxWidth: "600px" }}
        >
          🔒 We don’t store your email address. The search is performed securely and temporarily.
        </div>
 <div className="container py-4">
  {!breaches ? (      // beaches not found wait fo it  spiner thar cercle turn and loading 
    <div className="text-center text-light">
      <div className="spinner-border text-light" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  ) : breaches.found ? (    // if he found it make this 
    <div className="card bg-dark text-light mb-4 shadow">
      <div className="card-body">
        <h2 className="card-title mb-2">Email: {breaches.email}</h2>
        <p className="text-info mb-3 text-danger"> <strong>Number of breaches found:</strong> {breaches.found}</p>

        <h4 className="mt-3">Leaked Fields</h4>
        <p className="text-light bg-dark">
          These fields show the type of info that was leaked about you. We don’t have the right to give these values. Get a premium account to see leaked values.
        </p>
        <ul className="list-group mb-3">
          {breaches.fields.map((field, index) => (
            <li key={index} className="list-group-item bg-secondary text-light border-dark">
              {field}
            </li>
          ))}
        </ul>

        <h4 className="mt-3">Sources</h4>
        <p className="text-light bg-dark">
          This field shows the source of the leaks and the date.
        </p>
        <ul className="list-group">
          {breaches.sources.map((source, index) => (
            <li key={index} className="list-group-item bg-secondary text-light border-dark">
              {source.name} ({source.date})
            </li>
          ))}
        </ul>
      </div>
    </div>
  ) : (  // breaches not found make this 
    <p className="text-center" style={{ color: "darkgreen" }}>
  <strong><h1>No breaches found.</h1></strong>
</p>

  )}
</div>


        
      </div>


      <div className="container py-5">
        <div className="row">
          
    
          <div className="col-lg-8 mb-4">
    
            <div className="card bg-dark text-light mb-4">
              <div className="card-body">
                <h3 className="card-title mb-3">Common Risks After a Leak</h3>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item bg-dark text-light border-dark">Targeted phishing attacks</li>
                  <li className="list-group-item bg-dark text-light border-dark">Password reuse leading to account compromise</li>
                  <li className="list-group-item bg-dark text-light border-dark">Identity theft using personal info</li>
                  <li className="list-group-item bg-dark text-light border-dark">Sale of data on dark web marketplaces</li>
                </ul>
              </div>
            </div>

         
            <div className="card bg-dark text-light">
              <div className="card-body">
                <h3 className="card-title mb-3">Quick Protection Tips</h3>
                <div className="row">
                  <div className="col-sm-6 mb-3">
                    <div className="card bg-secondary text-light h-100">
                      <div className="card-body">
                        <h5 className="card-title">1. Use a Password Manager</h5>
                        <p className="card-text">Generates unique passwords and stores them securely.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="card bg-secondary text-light h-100">
                      <div className="card-body">
                        <h5 className="card-title">2. Enable Multi-Factor Authentication (MFA)</h5>
                        <p className="card-text">Significantly reduces unauthorized access risks.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="card bg-secondary text-light h-100">
                      <div className="card-body">
                        <h5 className="card-title">3. Review Account Activity</h5>
                        <p className="card-text">Login alerts are very helpful for early detection.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="card bg-secondary text-light h-100">
                      <div className="card-body">
                        <h5 className="card-title">4. Do Not Reuse Passwords</h5>
                        <p className="card-text">Change any leaked passwords immediately across all services.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
            <div className="card bg-secondary text-light mb-4">
              <div className="card-body">
                <h5 className="card-title">Quick Mind Map</h5>
                <ul className="list-unstyled small mb-0">
                  <li>Leaks ← Quick check ← Change passwords</li>
                  <li>Leaks ← MFA ← Account protection</li>
                  <li>Leaks ← Password Manager ← Unique secure passwords</li>
                </ul>
              </div>
            </div>

            
          </div>

        </div>
      </div>

      
     
    
  );
}
