import { useForm } from 'react-hook-form';
import React from 'react';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';

const Login = () => {
    const { register,handleSubmit, formState:{errors}} = useForm();
    const { signIn } = useAuth() ;
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';
    
const onSubmit = data => {
    signIn(data.email, data.password)
     .then(result =>{
      console.log(result.user);
      navigate(from)
     })
     .catch(error => {
        console.log(error);
        
     })
    console.log(data)
}
  return (
      <div className=" my-8">
            <form  onSubmit={handleSubmit(onSubmit)}
                 className="card card-body w-full max-w-sm shrink-0 ">
                    <fieldset className="fieldset">

                       
                     <h1 className="text-3xl font-bold text-center -mt-8 mb-5">Login now!</h1>

                    <label className="label">Email</label>
                      <input type="email" {...register('email')} className="input" placeholder="Email" />

                    <label className="label">Password</label>
                     <input type="password" {...register('password',
                                    { required: true, minLength: 6 })}
                      className="input" placeholder="Password" />
                      {
                        errors.password?.type === 'required' && <p
                        className='text-red-500'>Password is required</p>
                      }
                      {
                        errors.password?.type === 'minLength' && <p
                        className='text-red-500'>Password must be on 6 characters</p>
                      }

                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button  className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                  <p className='text-center'><small>New? <Link className='text-sm underline ml-2 text-blue-500' to='/register'>Registation Now!</Link></small></p>
            </form>
                 <SocialLogin></SocialLogin>
      </div>
  )
}

export default Login

