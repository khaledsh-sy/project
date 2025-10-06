
import React from 'react'
import Login from './Login';
import CheckEmail from './CheckEmail';
import { useState,useEffect } from 'react';
import Register from './Register'
import Home from './HomeProduct';
import axios from 'axios'
import AfterCreate from './AfterCreate'
import Comments from './Comments'

const App = () => {
 const [view, setView] = useState(localStorage.getItem("token") ? "home" : "login");
  const   [token,setToken]=useState(localStorage.getItem("token")|| null)
  const [prodcut,Setproduct]=useState([])
  const [breaches,setbreaches]=useState([])
  const [UserConncted,setUserConncted]=useState(null)
  const [dataComments,setDataCommnets]=useState([])
  const [userInfo, setUserInfo] = useState(() => {
  const storedUser = localStorage.getItem("userInfo");
  return storedUser ? JSON.parse(storedUser) : null;
});
const [refrech,setRefrech]=useState(false)
const [name,setprodname]=useState("")

const refreching = ()=>{
  setRefrech(!refrech)
}



const checkbreaches=async (email)=>{
  console.log(email,'emaaaaaaaaaaaaaaa')
  try {  
  const response = await axios.post(`http://localhost:5000/breaches?email=${encodeURIComponent(email)}`); // sending querry with encoded the email 
                setbreaches(response.data.breaches[0] || [])
    
  } catch (error) {
    console.log(error)
    
  }
}

console.log(breaches)

  const logout =()=>{
    localStorage.removeItem("token");
    setToken(null)
  }




useEffect(() => {  
   const getComments =async()=>{
    try {
      const response = await axios.get("http://localhost:5000/comments/All")
     setDataCommnets(response.data)
    } catch (error) {
      console.log(error);
    }
    
   }



  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products/getAll");
      Setproduct(response.data);
      console.log(response.data, "products fetched");
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUserConnected = async () => {
    if (userInfo && userInfo.email) {
      try {
        const response = await axios.get("http://localhost:5000/users/one", {
          params: { email: userInfo.email },
        });
        setUserConncted(response.data);
        console.log(response.data, "user connected");
      } catch (err) {
        console.log(err);
      }
    }
  };
    if (name.trim() === "") {                 // delete the spaces  if its empty  
 
    fetchProductByName("");                // call the function with empty vulue to get all the product
  }

  fetchData();
  fetchUserConnected();
  getComments();
}, [userInfo,refrech,name]);


const fetchProductByName = async (name) => {
  try {
    if (!name || name.trim() === "") {
      const response = await axios.get("http://localhost:5000/products/getAll");
      Setproduct(response.data);
      return;
    }

    const response = await axios.get("http://localhost:5000/products/getByName", {
      params: { name: name }
    });

    const productsArray = Array.isArray(response.data) ? response.data : [response.data]; // puting the respons in arry cause it came obj
    Setproduct(productsArray);

  } catch (error) {
    console.log(error);
  }
};





const handleSubmit = async (e,obj) => {
    e.preventDefault();
axios.post('http://localhost:5000/users/login',obj)
.then(response => {
      const { token, user } = response.data;    // store the token and the user  in the local storge 
   
    localStorage.setItem("token",token)
        localStorage.setItem("userInfo", JSON.stringify(user));
       setUserInfo(user)
    setToken(token)
    setView("home")
    
})
.catch(error => {
   
    alert('username or email or password wrong')
    console.log( error); 
});

}
console.log(userInfo,'rrrrrrrrrrrrr');


const handleCreateUser=(e,createUser)=>{
   e.preventDefault();
axios.post('http://localhost:5000/users/register',createUser)
.then(()=>{
  setView("AfterCreate")
})
.catch(error => {
   
    alert('username email is already used ')
    console.log( error); 
});

}

const handleOnSubmitComments= async(e,comments)=>{
e.preventDefault()
  try {  
    const response = await axios.post("http://localhost:5000/comments",comments)
    console.log("you add comments ",response.data)
    refreching()

    
  } catch (error) {
    console.log(error)
  }

}
console.log(userInfo)


if (!token) {
  return view === "Register" ? (
    <Register handleCreateUser={handleCreateUser} setView={setView} />
  ) : view === "AfterCreate" ? (
    <AfterCreate setView={setView} />
  ) : (
    <Login handleSubmit={handleSubmit} setView={setView} />
  );
}

  return (
    <div>  
    <nav className="navbar navbar-expand-lg bg-dark">
      <div className="container-fluid">
       
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active text-danger" aria-current="page" href="#" onClick={() => setView("home")}> <b>Home</b></a>
            </li>
           { <li className="nav-item">
              <a className="nav-link text-danger" href="#" onClick={() => setView('checkEmail')}> <b>check my Email</b></a>
            </li>}

             <li className="nav-item">
              <a className="nav-link text-danger" href="#"  onClick={()=>setView("Comments")}> <b> Chat Comments</b></a>
            </li>
            

            <li className="nav-item">
              <a className="nav-link text-danger" href="#"  onClick={()=>logout()}> <b> logOut</b></a>
            </li>


            
           
          </ul>

              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                      <li className="nav-item">
                      <span className="nav-link text-warning">
                    <b>Hello, {userInfo?.username /* the ? if the vulue empty  it dont break it */}</b>     
                      </span>
                   </li>
                 </ul>

          <form className="d-flex" role="search"  onSubmit={(e) => { e.preventDefault() ;fetchProductByName(name)}}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search For Proudct"
               value={name}
              onChange={(e) => setprodname(e.target.value)}
              aria-label="Search"
            />
            <button className="btn btn-outline-success"  type="submit">Search </button>
          </form>
        </div>
        
      </div>
    </nav> 
    
    <div></div>

    {view=== 'checkEmail' && <CheckEmail checkbreaches={checkbreaches} breaches={breaches} />}
    {view=== 'home' && <Home prodcut={prodcut} />}
    {view=== 'Comments' && <Comments handleOnSubmitComments={handleOnSubmitComments} UserConncted ={UserConncted} dataComments={dataComments} />}
 
    </div>
  );
  
}

export default App