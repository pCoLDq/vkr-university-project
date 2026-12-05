import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenName from '../../common/ScreenName/ScreenName';
import './SignIn.css'; 
import { useDispatch } from 'react-redux';
import { setToken } from '../../../utilities/redux/registerReducer/actions';

export default function SignIn () {

    const navigate = useNavigate();

    const [inputStyles, setInputStyles] = useState({
        borderColor: '',
    });

    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });

    const onChange = ({target: {name, value}}) => {
        setCredentials({...credentials, [name]: value});
    }

    const dispatch = useDispatch();

    const onSubmit = async (evt) => {
        if (evt) {
            evt.preventDefault();
        }

        const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        
        if(response.status !== 201) {
            setInputStyles({ borderColor: 'red', })
            return;
        }
        const resData = await response.json();

        dispatch(setToken(resData.accessToken));
        
        navigate('/')
    }

    return (
        <div>
            <ScreenName name='AUTHENTICATION' />
            <div className='auth-block'>
                <form onSubmit={onSubmit}>
                    <input type='text' name='email' placeholder='Email' style={inputStyles} value={credentials.email} onChange={onChange} required />
                    <input type='password' name='password' placeholder='Password' style={inputStyles} value={credentials.password} onChange={onChange} required />
                    <button type='submit'>Login</button>
                </form>
            </div>

            <div className='opposite-case'>
                <p>Haven't registered yet? <Link to='../signup' className='opposite-button'>Sign Up</Link></p>
            </div>
        </div>
    )
}