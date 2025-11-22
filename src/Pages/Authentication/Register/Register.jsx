import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import useAuth from '../../../hooks/useAuth'
import { Link, useLocation, useNavigate } from 'react-router'
import SocialLogin from '../SocialLogin/SocialLogin'
import axios from 'axios'
import useAxios from '../../../hooks/useAxios'

const Register = () => {
    const { register, handleSubmit ,formState: { errors },} = useForm()
    const { createUser , updateUserProfile} = useAuth() ;
    const [profilePic, setProfilePic] = useState('');
    const axiosInstance = useAxios();
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';


     const onSubmit = (data) =>{ 
        console.log(data) ;
        createUser(data.email, data.password )
         .then( async (result) => {
           console.log(result.user);

           // update userinfo in the database
                const userInfo = {
                    email: data.email,
                    role: 'user', // default role
                    created_at: new Date().toISOString(),
                    last_log_in: new Date().toISOString()
                }
                const userRes = await axiosInstance.post('/users', userInfo);
                console.log(userRes.data);

                // update user profile in firebase
                const userProfile = {
                    displayName: data.name,
                    photoURL: profilePic
                }
                updateUserProfile(userProfile)
                    .then(() => {
                        console.log('profile name pic updated')
                        navigate(from)
                    })
                    .catch(error => {
                        console.log(error)
                    })
         })
         .catch(error => {
          console.log(error);
         })        
    }

     const handleImageUpload = async (e) => {
        const image = e.target.files[0];
        console.log(image)

        const formData = new FormData();
        formData.append('image', image);
                      
        const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
        const res = await axios.post(imagUploadUrl, formData)

        setProfilePic(res.data.data.url);
        console.log('ssss',res.data.data.url);
        
    }
  return (
          <div className="my-8">
            <form  onSubmit={handleSubmit(onSubmit)}
                 className="card card-body w-full max-w-sm shrink-0 ">
                    <fieldset className="fieldset">

                       
                     <h1 className="text-3xl font-bold text-center -mt-14">Create an account!</h1>

                    <label className="label">Name</label>
                      <input type="text" {...register('name')} className="input" placeholder="Name" />
                      {
                        errors.email?.type === 'required' && <p className='text-red-500'>Name is required</p>
                      }

                      <label className="label">Upload your Image</label>
                        <input type="file" onChange={handleImageUpload} className="input" placeholder="Your Profile picture" />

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
                    <button  className="btn btn-neutral mt-4">Registation</button>

                    </fieldset>
                    <p className='text-center'><small>Already have an account?
                      <Link state={{from}} className='text-sm underline ml-2 text-blue-500' to='/login'
                      >Login</Link></small></p>
            </form>
                  <SocialLogin></SocialLogin>
      </div>
  )
}

export default Register