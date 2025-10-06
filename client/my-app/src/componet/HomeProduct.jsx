import React from 'react'

const Home = ({prodcut}) => {

   return (
 <div className="row shadow-sm bg-dark">
  {prodcut.map((obj) => (
    <div key={obj.id} className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm bg-dark text-white p-3">
        <img
          src={obj.image}
          className="card-img-top"
          alt={obj.name}
          style={{ width: "100%", height: "200px", objectFit: "contain", backgroundColor: "#000" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title"><b>Name: {obj.name}</b></h5>
          <p className="card-text" style={{ flexGrow: 1 }}>
            Description: {obj.description}
          </p>
          <h6 className="text-danger fw-bold">${obj.price}</h6>
          <button className="btn btn-success mt-2">Buy Now</button>
        </div>
      </div>
    </div>
  ))}
</div>

   )
}

export default Home