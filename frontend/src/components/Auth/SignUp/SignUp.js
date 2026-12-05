import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenName from '../../common/ScreenName/ScreenName';

export default function SignUp () {

    const navigate = useNavigate();

    const [inputStyles, setInputStyles] = useState({
        borderColor: '',
    });

    const [regData, setRegData] = useState({
        email: '',
        password: ''
    });

    const onChange = ({target: {name, value}}) => {
        setRegData({...regData, [name]: value});
    }

    const onSubmit = async (evt) => {
        if (evt) {
            evt.preventDefault();
        }

        const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/users`, {
            method: 'POST',
            body: JSON.stringify(regData),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        
        if(response.status !== 201) {
            setInputStyles({ borderColor: 'red', })
            return;
        }
        
        navigate('/auth/signin')
    }

    return (
        <div>
            <ScreenName name='REGISTRATION' />
            <div className='auth-block'>
                <form onSubmit={onSubmit}>
                    <input type='text' name='email' placeholder='Email' style={inputStyles} value={regData.email} onChange={onChange} required />
                    <input type='password' name='password' placeholder='Password' style={inputStyles} value={regData.password} onChange={onChange} required />
                    <input type='text' name='firstName' placeholder='First Name' style={inputStyles} value={regData.firstName} onChange={onChange} required />
                    <input type='text' name='lastName' placeholder='Last Name' style={inputStyles} value={regData.lastName} onChange={onChange} required />
                    <input type='text' name='phoneNumber' placeholder='Phone Number' style={inputStyles} value={regData.phoneNumber} onChange={onChange} required />
                    <input type='text' name='postalCode' placeholder='Postal Code' style={inputStyles} value={regData.postalCode} onChange={onChange} />
                    <button type='submit'>Sign Up</button>
                </form>
            </div> 

            <div className='opposite-case'>
                <p>Already registered? <Link to='../signin' className='opposite-button'>Sign In</Link></p>
            </div>
        </div>
    )
}