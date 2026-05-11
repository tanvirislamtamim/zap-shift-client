import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router'; // Note: check if you meant 'react-router-dom'
import SocialLogin from '../SocialLogin/SocialLogin';
import useAuth from '../../../hooks/useAuth';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const {signIn } = useAuth();
    const location = useLocation();
    const from = location.state?.from || "/";
    const navigate = useNavigate();

    const onSubmit = (data) => {
        signIn(data.email, data.password)
        .then((result) => {
            console.log(result.user);
            navigate(from, {replace: true})
        }).catch((error) => {
            console.log(error)
        });
    }

    return (
        /* Main card wrapper with light background and subtle shadow */
        <div className="card bg-white w-full max-w-sm  mx-auto shadow-xl border border-gray-100">
            <div className="card-body">
                {/* Text color changed to a dark gray for better readability on light theme */}
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Login</h1>
                
                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="fieldset">
                        <label className="label text-gray-600 font-medium">Email</label>
                        <input 
                            type="email" 
                            {...register("email", { required: true })} 
                            className="input input-bordered bg-gray-50 text-gray-800 focus:border-[#CAEB66]" 
                            placeholder="Email" 
                        />
                        {errors.email && <p className='text-red-500 text-xs mt-1'>Email is required</p>}

                        <label className="label text-gray-600 font-medium mt-2">Password</label>
                        <input 
                            type="password" 
                            {...register("password", { required: true, minLength: 6 })} 
                            className="input input-bordered bg-gray-50 text-gray-800 focus:border-[#CAEB66]" 
                            placeholder="Password" 
                        />

                        {/* Error Messages */}
                        {errors.password?.type === "required" && (
                            <p className='text-red-500 text-xs mt-1'>Password is required</p>
                        )}
                        {errors.password?.type === "minLength" && (
                            <p className='text-red-500 text-xs mt-1'>Password must be at least 6 characters</p>
                        )}

                        <div className="mt-2">
                            <a className="link link-hover text-sm text-gray-500">Forgot password?</a>
                        </div>

                        {/* Button color kept as per your design but text optimized */}
                        <button className="btn border-none text-gray-900 bg-[#CAEB66] hover:bg-[#b8d65a] mt-6 w-full font-bold">
                            Login
                        </button>

                        <div className="mt-4 text-center text-sm text-gray-600">
                            New to this Website?{" "}
                            <Link to="/register" className="link link-hover text-[#9ac51a] font-semibold">
                                Create Account
                            </Link>
                        </div>
                    </fieldset>
                </form>

                
                
                <SocialLogin />
            </div>
        </div>
    );
};

export default Login;