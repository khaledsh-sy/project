import React, { useState } from 'react';
import axios from 'axios';

function AddProduct({ onCancel, onProductAdded }) {
  const [objProduct, setObjProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: ""
  });

  const handleOnChange = (e) => {
    const { id, value } = e.target;
    setObjProduct(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!objProduct.name || !objProduct.description || !objProduct.price || !objProduct.image) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/products/create', objProduct);
      console.log(response.data, 'Product added');
      alert('Product added successfully!');

      setObjProduct({ name: "", description: "", price: "", image: "" });

      if (onProductAdded) onProductAdded(response.data);

    } catch (err) {
      console.error(err);
      alert('Failed to add product');
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        width: '100%',
        maxWidth: '450px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Add New Product</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input
            type="text"
            id='name'
            placeholder="Product name"
            value={objProduct.name}
            onChange={handleOnChange}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <textarea
            id='description'
            placeholder="Description"
            value={objProduct.description}
            onChange={handleOnChange}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', resize: 'vertical' }}
          />
          <input
            type="number"
            id="price"
            placeholder="Price"
            value={objProduct.price}
            onChange={handleOnChange}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <input
            type="text"
            id="image"
            placeholder="Image URL"
            value={objProduct.image}
            onChange={handleOnChange}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
            <button type="submit" style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: '#4CAF50',
              color: 'white',
              cursor: 'pointer',
              marginRight: '10px'
            }}>Add Product</button>
            <button type="button" onClick={onCancel} style={{
              flex: 1,
              padding: '10px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: '#f44336',
              color: 'white',
              cursor: 'pointer'
            }}>Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
