import React from 'react';
import Icon from '@mdi/react';
import { mdiAccountCircle, mdiBell } from '@mdi/js';
import './Control.css';
import { Link} from 'react-router-dom';

export default function Control () {
    return (
        <div className='control'>
            <div className='control-item'>
                    <Link to=''><Icon path={mdiAccountCircle} size='43px' color='white'></Icon></Link>
            </div>

            <div className='control-item'>
                <Link to=''><Icon path={mdiBell} size='43px'  color='white'></Icon></Link>
            </div>

        </div>
    )
}