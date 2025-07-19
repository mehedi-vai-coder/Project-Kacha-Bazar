import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SocialLogin from './SocialLogin';
import useAuth from '../../Hooks/useAuth';



const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';
    const { signIn } = useAuth();

    const onSubmit = (data) => {
        // console.log(data);

        signIn(data.email, data.password)
            .then(result => {
                navigate(from);
                console.log(result.user);
            })
            .catch(error => {
                console.log(error);
            });
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-lg p-6">
                <h2 className="text-3xl font-bold text-center mb-6 text-blue-500">Login to Your Account</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            {...register('email', { required: true })}
                            className="input input-bordered w-full"
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">Email is required</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: true,
                                minLength: 6,
                            })}
                            className="input input-bordered w-full"
                            placeholder="Enter your password"
                        />
                        {errors.password?.type === 'required' && (
                            <p className="text-red-500 text-sm mt-1">Password is required</p>
                        )}
                        {errors.password?.type === 'minLength' && (
                            <p className="text-red-500 text-sm mt-1">Password must be at least 6 characters</p>
                        )}
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right text-sm">
                        <a href="#" className="text-blue-500 hover:underline">Forgot password?</a>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="btn btn-primary w-full mt-2">Login</button>

                    {/* Register Link */}
                    <p className="text-center text-sm mt-4">
                        Don't have an account?
                        <Link to="/register" className="text-blue-500 font-medium hover:underline ml-1">Register</Link>
                    </p>
                </form>

                {/* Social Login (optional) */}
                <SocialLogin />
            </div>
        </div>
    );
};

export default Login;
