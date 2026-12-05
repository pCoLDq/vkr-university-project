import React from 'react';
import { Outlet } from 'react-router-dom';
import SignIn from './SignIn/SignIn';
import './Auth.css'; 

export default function Auth () {

    return (
        <div>
            <SignIn />
            <Outlet />
        </div>
    )
}