import { useContext, useEffect, useState } from "react";

import { updateProfile } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../Context/AuthConext";

const Register = () => {
    const { createUser, user } = useContext(AuthContext);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleRegister = async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        try {
            const res = await createUser(email, password);
            await updateProfile(res.user, {
                displayName: name,
                photoURL: photo
            });

            // await axios.put(`http://localhost:5000/api/users/${email}`, {
            //     name,
            //     photo,
            //     role: "user"
            // });

            const { data } = await axios.post("http://localhost:5000/api/auth/jwt", {
                email
            });

            localStorage.setItem("access-token", data.token);
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={handleRegister} className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md space-y-4">
                <h2 className="text-3xl font-bold text-center text-green-600">Create Account</h2>

                <input name="name" type="text" placeholder="Full Name" className="input input-bordered w-full" required />

                <input name="photo" type="text" placeholder="Photo URL" className="input input-bordered w-full" required />

                <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required />

                <input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required />
                {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                <button className="btn bg-green-500 hover:bg-green-600 text-white w-full">Register</button>

                <p className="text-center text-sm">
                    Already have an account? <Link to="/login" className="text-blue-600 font-semibold">Login here</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
