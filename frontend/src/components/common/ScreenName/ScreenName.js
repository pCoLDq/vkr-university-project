import React from 'react';
import PropTypes from 'prop-types';
import './ScreenName.css'

function ScreenName(props) {
  return (
    <h3 className='screen-name'>{props.name}</h3>
  );
}

 ScreenName.propTypes = {
    name: PropTypes.string.isRequired,
 }; 

export default ScreenName;