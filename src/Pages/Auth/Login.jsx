

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { BACKENDURL } from "../../App";

import axios from "axios";

import useAuth from "../../Hooks/useAuth";
import { useToast } from "../../Components/Context/ToastContext";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");
    const { showToast } = useToast();

    const [form, setForm] = useState({

        email: "",

        password: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        if (!form.email || !form.password) {

            setError("All fields are required");

            showToast("warning", "All fields are required");

            return;
        }

        try {

            setLoading(true);

            const res = await axios.post(

                `${BACKENDURL}/auth/login`,

                form

            );

            login(

                res.data.user,

                res.data.token

            );
            showToast("success", "Login Successful");

            navigate("/dashboard");

        }

        catch (err) {

            const message =
                err.response?.data?.message ||
                "Login Failed";

            setError(message);

            showToast("error", message);
        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <form

                onSubmit={handleSubmit}

                className="bg-white w-[400px] rounded-xl shadow-lg p-8"

            >

                <h2 className="text-3xl text-[#254593] font-bold text-center mb-6">

                    Employee Management System

                </h2>

                   <h2 className="text-xl font-bold text-center mb-6">

                    Login

                </h2>

        

                <div className="mb-4">

                    <label>Email</label>

                    <input

                        type="email"

                        name="email"

                        className="input-box"

                        placeholder="Enter Email"

                        value={form.email}

                        onChange={handleChange}

                    />

                </div>

                <div className="mb-5">

                    <label>Password</label>

                    <input

                        type="password"

                        name="password"

                        className="input-box"

                        placeholder="Enter Password"

                        value={form.password}

                        onChange={handleChange}

                    />

                </div>

                <button

                    className="primary-btn w-full"

                    disabled={loading}

                >

                    {

                        loading

                            ?

                            "Please Wait..."

                            :

                            "Login"

                    }

                </button>

            </form>

        </div>

    );

};

export default Login;