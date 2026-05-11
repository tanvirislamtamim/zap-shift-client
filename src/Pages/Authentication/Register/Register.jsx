import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import axios from 'axios';
import { updateProfile } from 'firebase/auth';
import useAxios from '../../../hooks/useAxios';

const Register = () => {
    const { register , handleSubmit, formState: {errors} } = useForm();
    const  {createUser } = useAuth();
    const axiosInstance = useAxios();
    const [profilePic, setProfilePic] = useState('');   
    const onSubmit = (data) => {
        console.log(data);
        createUser(data.email, data.password)
        .then(async (result) => {

            const userInfo = {
                email: data.email,
                role: 'user',
                created_at: new Date().toISOString(),
                last_log_in: new Date().toISOString()
            }
            const userRes = await axiosInstance.post('/users', userInfo);
            console.log(userRes.data);

            const userProfile = { displayName: data.name, photoURL: profilePic };
            return updateProfile(result.user, userProfile)
            .then(() => {
                console.log('Profile updated successfully');
            })
            .catch(error => {
                console.log('Error updating profile:', error.message);
            });
        })
        .catch(error => {
            console.log(error.message);
        });
    }

    const handleImageUpload = async(event) => {
        const image = event.target.files[0];
        console.log(image);
        const formData = new FormData();
        formData.append('image', image);

        const res = await axios.post (`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_imgbb_key}`, formData);
        console.log(res.data)
        setProfilePic(res.data.data.url);
    }
    return (
        <div className="card bg-white w-full max-w-sm shrink-0 shadow-xl border border-gray-100">
            <div className="card-body">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Create Account</h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        <label className="label text-gray-600 font-medium">Profile Picture</label>
                        <input type="file" className="input input-bordered bg-gray-50 text-gray-800 focus:border-[#CAEB66]" onChange={handleImageUpload} name="" placeholder='Your Profile Picture' id="" />
                        <label className="label text-gray-600 font-medium">Email</label>
                        <input type="email" {...register("email", { required: true })} className="input input-bordered bg-gray-50 text-gray-800 focus:border-[#CAEB66]"  placeholder="Email" />
                        {
                            errors.email?.type === "required" && <p className='text-red-500'>Email is required</p>
                        }



                        <label className="label text-gray-600 font-medium mt-2">Password</label>
                        <input type="password" {...register("password", { required: true , minLength: 6 })} className="input input-bordered bg-gray-50 text-gray-800 focus:border-[#CAEB66]" placeholder='Password' />
                        {
                            errors.password?.type === "required" && <p className='text-red-500'>Password is required</p>
                        }
                        {
                            errors.password?.type === "minLength" && <p className='text-red-500'>Password must be at least 6 characters</p>
                        }

                        <div className="mt-4 text-center text-sm text-gray-600">Already Have An Account? <Link to="/login" className="link link-hover text-[#9ac51a] font-semibold">Login</Link></div>
                        <button className="btn text-black bg-[#CAEB66] hover:bg-[#b8d65a] mt-4">Register</button>
                    </fieldset>
                </form>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Register;