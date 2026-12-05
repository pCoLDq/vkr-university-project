import React, { useEffect, useState } from 'react';
import ScreenName from '../common/ScreenName/ScreenName';
import { useSelector, useDispatch } from 'react-redux';
import { setCart } from '../../utilities/redux/mainReducer/actions';

export default function Cart () {
  const cart = useSelector((state) => state.mainReducer.cart);
  const accessToken = useSelector((state) => state.registerReducer.token);
  const dispatch = useDispatch();
  
  const removeFromCart = product => {
    const newCart = cart.filter(p => p.id !== product.id)
    dispatch(setCart(newCart))
  }

  const makeOrder = () => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/api/products/orders/batch`, {
      method: 'POST',
      body: JSON.stringify({
        productIds: cart.map(p => p.id),
      }),
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      }
    }).then(res => {
      if (res.status === 201 ) {
        dispatch(setCart([]))
      } 
    })
  }

  return (
      <div>
          <ScreenName name='CART' />
          {cart?.length > 0 && 
            <>
            <div className="card-grid" style={{ flexDirection: 'column', alignItems: 'center' }}>
                {cart.map((product, i) => (
                  <div className="product-card" key={i} style={{display: 'flex', width: '900px', height: '270px'}}>
                  <div className="product-tumb" style={{ width: '600px', height: '100%' }}>
                    <img style={{ maxHeight: '225px' }} src={product.photoUrl ? `${process.env.REACT_APP_API_BASE_URL}/api/storage`+product.photoUrl : "https://shorturl.at/nAIJR"} alt="" /> 
                  </div>
                  <div className="product-details" style={{ padding: '20px', width: '100%' }}>
                    <span className="product-catagory">{product.category}</span>
                    <h4><a href="">{product.name}</a></h4>
                    <p style={{ height: '40px' }}>{product.description}</p>
                    <p style={{ height: 'fit-content', margin: 0, textAlign: 'right', fontSize: 12 }}>Stored in {product.storedIn} ({product.distance} km)</p>
                    <p style={{ height: 'fit-content', marginBottom: '10px', textAlign: 'right',  fontSize: 12 }}>Delivery time: {product.deliveryTime} min</p>
                    <div className="product-bottom-details" style={{ paddingTop: '10px' }}>
                      <div className="product-price" style={{ marginTop: '15px' }}>{product.price} ₽</div>
                      <div className="product-links">
                        <button style={{ width: '120px' }} className="remove-from-cart-button" onClick={() => removeFromCart(product)} >REMOVE</button> 
                      </div>
                    </div>
                  </div>
                </div>
                ))}
            </div>
            <button style={{ width: '120px', display: 'block', margin: 'auto', marginBottom: '50px' }} className="make-order-button" onClick={makeOrder} >ORDER ALL</button> 
            </>
          }
      </div>
  )
}