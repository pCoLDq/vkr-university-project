import React, { useEffect, useState } from 'react';
import ScreenName from '../common/ScreenName/ScreenName';
import { useSelector } from 'react-redux';

export default function Orders () {

  const [orders, setOrders] = useState([]);
  const accessToken = useSelector((state) => state.registerReducer.token);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/api/products/orders`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      }
    })
    .then(res => res.json())
    .then(json => setOrders(json))
  }, [accessToken])

  return (
      <div>
          <ScreenName name='ORDERS' />
          {orders?.length > 0 && 
            <div className="card-grid" style={{ flexDirection: 'column', alignItems: 'center' }}>
                {orders.map((order, i) => (
                  <div className="product-card" key={i} style={{display: 'flex', width: '900px'}}>
                  <div className="product-tumb" style={{ width: '400px', height: '100%' }}>
                    <img style={{ maxHeight: '190px' }} src={order.product.photoUrl ? `${process.env.REACT_APP_API_BASE_URL}/api/storage`+order.product.photoUrl : "https://shorturl.at/nAIJR"} alt="" /> 
                  </div>
                  <div className="product-details" style={{ padding: '20px', width: '100%' }}>
                    <span className="product-catagory">{order.product.category}</span>
                    <h4><a href="">{order.product.name}</a></h4>
                    <p style={{ height: '40px' }}>{order.product.description}</p>
                    <div className="product-bottom-details" style={{ paddingTop: '10px' }}>
                      <div className="product-price" style={{ marginTop: '15px' }}>{order.totalPrice} ₽</div>
                      <div className="product-links">
                        <p className="order-status" style={{margin:'15px 15px 0px 0px', height: '0px'}}>{order.status}</p>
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