import React from 'react';
import { Link } from 'react-router-dom';
import './Sections.css';

export default function Sections () {
    return (
        <div className='sections'>
            <div className='section'>
                <Link to='browse'><p className='section-text'>BROWSE</p></Link>
            </div>

            <div className='section'>
                <Link to='cart'><p className='section-text'>CART</p></Link>
            </div>

            <div className='section'>
                <Link to='orders'><p className='section-text'>ORDERS</p></Link>
            </div>

        </div>
    )
}