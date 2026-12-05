import React, { useEffect, useState } from 'react';
import ScreenName from '../common/ScreenName/ScreenName';
import './Marketplace.css'; 
import { useSelector, useDispatch } from 'react-redux';
import { setCart } from '../../utilities/redux/mainReducer/actions';


export default function Marketplace () {

  const [recs, setRecs] = useState([]);
  const accessToken = useSelector((state) => state.registerReducer.token);
    
    useEffect(() => {
      fetch(`${process.env.REACT_APP_API_BASE_URL}/api/products/recommendations`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        }
      })
      .then(res => res.json())
      .then(json => setRecs(json))
    }, [accessToken])

    const dispatch = useDispatch();
    
    const cart = useSelector((state) => state.mainReducer.cart);
    const addToCart = async product => {
      dispatch(setCart([...cart, product]));
    }
    
    return (
        <div>
            <ScreenName name='MARKETPLACE' />
            <div className="card-grid">
                {recs?.map((rec, i) => (
                  <div className="product-card" key={i}>
                  <div className="badge">Hot</div>
                  <div className="product-tumb">
                    <img src={rec?.product.photoUrl ? `${process.env.REACT_APP_API_BASE_URL}/api/storage`+rec.product.photoUrl : "https://shorturl.at/nAIJR"} alt="" /> 
                  </div>
                  <div className="product-details">
                    <span className="product-catagory">{rec.product.category}</span>
                    <h4><a href="">{rec.product.name}</a></h4>
                    <p>{rec.product.description}</p>
                    <p style={{ height: 'fit-content', margin: 0, textAlign: 'right', fontSize: 12 }}>Stored in {rec.product.storedIn} ({rec.product.distance} km)</p>
                    <p style={{ height: 'fit-content', marginBottom: '10px', textAlign: 'right',  fontSize: 12 }}>Delivery time: {rec.product.deliveryTime} min</p>
                    <div className="product-bottom-details">
                      <div className="product-price">{rec.product.price} ₽</div>
                      <div className="product-links">
                        <button style={{ width: '120px' }} className="add-to-cart-button" onClick={() => addToCart(rec.product)} >ADD TO CART</button> 
                      </div>
                    </div>
                  </div>
                </div>
                ))}
            </div>
        </div>
    )
}