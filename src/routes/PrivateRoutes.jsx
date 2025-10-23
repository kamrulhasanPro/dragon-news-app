import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/Spinner';

const PrivateRoutes = ({children}) => {
    const {user, loader} = useAuth()
    const location = useLocation()
    // console.log(location);

    if(loader){
        return <Spinner/>
    }

    if(!user){
        return <Navigate to={'/login'} state={location.pathname}/>
    }

    return children

};

export default PrivateRoutes;