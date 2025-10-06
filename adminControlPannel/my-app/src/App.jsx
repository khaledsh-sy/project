import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Adding from './Adding';

function App() {
  const [data, setData] = useState([]);
  const [view, setView] = useState('app'); // 'app' أو 'add'

  const deleting = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/delete/${id}`);
      console.log('deleted');
      setData(prev => prev.filter(product => product.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/products/getAll");
        setData(response.data);
        console.log(response.data, "products fetched");
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  // دالة لإرجاع عرض المنتجات بعد إضافة منتج أو إلغاء
  const handleBack = () => setView('app');

  if (view === 'add') {
    // إذا كانت الشاشة في وضع الإضافة، نظهر AddProduct فقط
    return <Adding onProductAdded={(newProduct) => { setData(prev => [newProduct, ...prev]); handleBack(); }} onCancel={handleBack} />;
  }

  // عرض لوحة المنتجات مع Navbar
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      <nav style={{
        width: '100%',
        backgroundColor: '#333',
        color: 'white',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1000
      }}>
        <h3 style={{ margin: 0 }}>Admin C Panel</h3>
        <div>
          <button
            onClick={() => setView('add')}
            style={{
              marginRight: '15px',
              padding: '6px 12px',
              border: 'none',
              borderRadius: '5px',
              backgroundColor: '#4CAF50',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Add Product
          </button>
          <a href="#comments" style={{ color: 'white', textDecoration: 'none' }}>Comments</a>
        </div>
      </nav>

      <div style={{ paddingTop: '80px', padding: '20px' }}>
        <h2 id="products">Products</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
          {data.length === 0 ? (
            <p>Loading products...</p>
          ) : (
            data.map(product => (
              <div key={product.id} style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '15px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                width: '250px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }}
                />
                <h4 style={{ marginBottom: '8px' }}>{product.name}</h4>
                <p style={{ marginBottom: '8px', color: '#555', fontSize: '14px', flexGrow: 1 }}>{product.description}</p>
                <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>${product.price}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <button style={{
                    padding: '6px 12px',
                    border: 'none',
                    borderRadius: '5px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    cursor: 'pointer'
                  }}>Edit</button>
                  <button style={{
                    padding: '6px 12px',
                    border: 'none',
                    borderRadius: '5px',
                    backgroundColor: '#f44336',
                    color: 'white',
                    cursor: 'pointer'
                  }} onClick={() => deleting(product.id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
