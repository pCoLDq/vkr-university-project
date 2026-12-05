import React from 'react';
import ReactDOM from 'react-dom'; 
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import PrivateRoutes from './utilities/PrivateRoute';
import Auth from './components/Auth/Auth';
import SignUp from './components/Auth/SignUp/SignUp';
import Marketplace from './components/Marketplace/Marketplace';
import Browse from './components/Browse/Browse';
import Orders from './components/Orders/Orders';
import initRedux from './utilities/redux';
import { PersistGate } from 'reduxjs-toolkit-persist/integration/react'
import { Provider } from 'react-redux';
import Cart from './components/Cart/Cart';

const redux = initRedux();

ReactDOM.render(
  <BrowserRouter>


      <Provider store={redux.store}>
        <PersistGate loading={null} persistor={redux.persistor}>
          <Routes>
            <Route path='/' element={<App />}>

              <Route path='/' element={<PrivateRoutes />}>
                <Route path='/' element={<Marketplace />} />
                <Route path='browse' element={<Browse />} />
                <Route path='cart' element={<Cart />} />
                <Route path='orders' element={<Orders />} />
              </Route>
    
              <Route path='auth'>
                <Route path='signin' element={<Auth />} />
                <Route path='signup' element={<SignUp />} />
              </Route>


            </Route>
          </Routes>
        </PersistGate>
      </Provider>
        


  </BrowserRouter>,
  document.getElementById('root')
);
