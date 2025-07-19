import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import SocialLogin from './SocialLogin';
import axios from 'axios';
import useAxios from '../../Hooks/useAxios';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { createUser, updateUserInfo } = useAuth();
    const [profile, setProfile] = useState('');
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';
    const axiosInstance = useAxios();

    const onSubmit = async (data) => {
        setLoading(true);
        createUser(data.email, data.password)
            .then(async (result) => {
                console.log(result.user);

                const userInfo = {
                    name: data.name, // ✅ include name
                    email: data.email,
                    role: "user",
                    created_at: new Date().toISOString(),
                    last_log_in: new Date().toISOString(),
                    profile: profile
                };

                const userRes = await axiosInstance.post('/users', userInfo);
                console.log(userRes.data);

                const userProfile = {
                    displayName: data.name,
                    photoURL: profile
                };

                updateUserInfo(userProfile)
                    .then(() => {
                        navigate(from);
                        console.log("Profile updated");
                    })
                    .catch(error => {
                        console.log(error);
                    });
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setLoading(false);
            });
    };


    const handleImageUpload = async (e) => {
        const image = e.target.files[0];
        const formData = new FormData();
        formData.append('image', image);

        try {
            const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_KYE}`;
            const res = await axios.post(imageUploadUrl, formData);
            setProfile(res.data.data.url);
        } catch (error) {
            console.error('Image upload failed:', error);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-lg p-6">
                <h2 className="text-3xl font-bold text-center mb-6 text-blue-500">Create an Account</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Profile Image Upload */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Upload Profile Photo</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="file-input file-input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input
                            type="text"
                            {...register('name', { required: true })}
                            className="input input-bordered w-full"
                            placeholder="Enter your name"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">Name is required</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            {...register('email', { required: true })}
                            className="input input-bordered w-full"
                            placeholder="Enter your email"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">Email is required</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            {...register('password', { required: true, minLength: 6 })}
                            className="input input-bordered w-full"
                            placeholder="Enter your password"
                        />
                        {errors.password?.type === 'required' && <p className="text-red-500 text-sm mt-1">Password is required</p>}
                        {errors.password?.type === 'minLength' && <p className="text-red-500 text-sm mt-1">Password must be at least 6 characters</p>}
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="btn btn-primary w-full mt-4" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>

                    {/* Login Link */}
                    <p className="text-center text-sm mt-4">
                        Already have an account?
                        <Link state={{ from }} to="/login" className="text-blue-500 font-medium hover:underline ml-1">Login</Link>
                    </p>
                </form>
                {/* social Login */}
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Register;
