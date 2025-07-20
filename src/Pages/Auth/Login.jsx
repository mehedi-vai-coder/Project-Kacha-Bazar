import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import SocialLogin from './SocialLogin';
import useAuth from '../../Hooks/useAuth';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';
    const { signIn } = useAuth();

    const onSubmit = async (data) => {
        try {
            await signIn(data.email, data.password);
            toast.success('Login successful! 🎉');
            navigate(from, { replace: true });
        } catch (error) {
            console.error(error);
            if (error.message.includes('auth/user-not-found')) {
                toast.error('No account found with this email.');
            } else if (error.message.includes('auth/wrong-password')) {
                toast.error('Incorrect password, please try again.');
            } else {
                toast.error('Login failed, please check your credentials.');
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10 animate-fade-in">
                <h2 className="text-3xl font-extrabold text-center text-blue-600 mb-6">Welcome Back</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            {...register('email', { required: true })}
                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">Email is required</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            {...register('password', { required: true, minLength: 6 })}
                            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${errors.password ? 'border-red-400' : 'border-gray-300'}`}
                            placeholder="Enter your password"
                        />
                        {errors.password?.type === 'required' && (
                            <p className="text-red-500 text-xs mt-1">Password is required</p>
                        )}
                        {errors.password?.type === 'minLength' && (
                            <p className="text-red-500 text-xs mt-1">Password must be at least 6 characters</p>
                        )}
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right text-xs">
                        <a href="#" className="text-blue-500 hover:underline">Forgot password?</a>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Login
                    </button>

                    {/* Register Link */}
                    <p className="text-center text-sm text-gray-600 mt-4">
                        Don't have an account?
                        <Link to="/register" className="text-blue-500 font-semibold hover:underline ml-1">Register</Link>
                    </p>
                </form>

                <div className="mt-6">
                    <SocialLogin />
                </div>
            </div>
        </div>
    );
};

export default Login;
