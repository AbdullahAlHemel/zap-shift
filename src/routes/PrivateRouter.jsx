import React from 'react'
import useAuth from '../hooks/useAuth'
import { Navigate, useLocation, useNavigate } from 'react-router';

const PrivateRouter = ({children}) => {
    const {user, loading} = useAuth();
    const  location = useLocation();

    if(loading){
      return <div className="flex items-center justify-center h-screen">
                 <span className="loading loading-spinner text-neutral"></span>
             </div>
    }
    if(!user){
      return <Navigate state={{from: location.pathname}} to='/login'></Navigate>
    }
  return children
}

export default PrivateRouter