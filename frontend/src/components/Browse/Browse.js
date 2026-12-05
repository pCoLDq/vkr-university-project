import React, {  useState } from 'react';
import ScreenName from '../common/ScreenName/ScreenName';
import './Browse.css'; 
import { useSelector } from 'react-redux';

export default function Browse () {

  const [products, setProducts] = useState([]);
  const accessToken = useSelector((state) => state.registerReducer.token);

  const onSubmit = async (evt) => {
    if (evt) {
        evt.preventDefault();
    }

    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/products/browse?${new URLSearchParams({query: evt.target?.elements.search.value})}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      }
    })
    
    const resData = await response.json();
    setProducts(resData);
  }

  const onBuy = async (productId) => {
    const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/products/orders`, {
      method: 'POST',
      body: JSON.stringify({productId}),
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      }
    })

    if (response.status === 201) {

    }
  }

  return (
      <div>
          <ScreenName name='BROWSE' />
          <div className="search-container">
            <form onSubmit={onSubmit} className="search-form">
              <input type="search" id="search" placeholder="Search" name="search" className="input_field" />
              <button type="submit" id="btn" className="search_btn">Search</button>
            </form>
          </div>
          {products?.length > 0 && 
            <div className="card-grid" style={{ flexDirection: 'column', alignItems: 'center' }}>
                {products.map((product, i) => (
                  <div className="product-card" key={i} style={{display: 'flex', width: '900px'}}>
                  <div className="product-tumb" style={{ width: '400px', height: '100%' }}>
                    <img style={{ maxHeight: '190px' }} src={product.photoUrl ? `${process.env.REACT_APP_API_BASE_URL}/api/storage`+product.photoUrl : "https://shorturl.at/nAIJR"} alt="" /> 
                  </div>
                  <div className="product-details" style={{ padding: '20px', width: '100%' }}>
                    <span className="product-catagory">{product.category}</span>
                    <h4><a href="">{product.name}</a></h4>
                    <p style={{ height: '40px' }}>{product.description}</p>
                    <div className="product-bottom-details" style={{ paddingTop: '10px' }}>
                      <div className="product-price" style={{ marginTop: '15px' }}>{product.price} ₽</div>
                      <div className="product-links">
                        <button style={{ width: '100px' }} className="buy-button" onClick={() => onBuy(product.id)} >BUY</button>
                        <a href=""><i className="fa fa-shopping-cart"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
                ))}
            </div>
          }
      </div>
  )
}