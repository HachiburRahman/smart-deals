/* eslint-disable no-unused-vars */
import React, { use } from 'react';
import { AuthContext } from './AuthContext';
import Loading from '../Pages/Loading/Loading';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}=use(AuthContext)
    const location=useLocation()
    // console.log(location)

    if(loading)
    {
        return <Loading></Loading>
    }
    else if(user)
    {
        return children
    }
    else
    {
        return <Navigate to={'/auth/login'} state={location.pathname}></Navigate>
    }
    
};

export default PrivateRoute;