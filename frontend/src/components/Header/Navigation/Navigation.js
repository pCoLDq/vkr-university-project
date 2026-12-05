import React from 'react';
import Control from './Control/Control';
import Sections from './Sections/Sections';
import './Navigation.css'; 

export default function Navigation () {
    return (
        <div className='nav'>
            <a href='/'><h1 className='logo'>MARKETPLACE</h1></a>
            <Sections />
            <Control />
        </div>
    )
}