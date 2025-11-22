import React from 'react'
import { Outlet } from 'react-router'
import authImg from '../../src/assets/authImage.png'
import ProFastLogo from '../Pages/Shared/ProFastLogo/ProFastLogo'

const AuthLayout = () => {
  return (
    <div className="p-12 bg-base-200 max-w-5xl m-auto">
        <ProFastLogo></ProFastLogo>
        <div className="hero-content flex-col lg:flex-row-reverse">
             <div className='flex-1 '>
                <img src={authImg}className="max-w-sm rounded-lg "/>            
             </div>
             <div className='flex-1 '>
                <Outlet></Outlet>
             </div>
        </div>
    </div>
  )
}

export default AuthLayout