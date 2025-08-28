import React, { useState } from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

    const { backendUrl, setIsLoggedIn, getUserData} = useAppContext();

    const [state, setState] = useState("Sign Up");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        axios.defaults.withCredentials = true;

        try{
            if( state === "Sign Up"){
                
                const {data} = await axios.post(backendUrl + "/api/auth/register", {
                    name: name,
                    email: email,
                    password: password
                });

                if( data.success){
                    setIsLoggedIn(true);
                    getUserData();
                    navigate("/");
                    toast.success(data.message);
                }
                else{
                    toast.error(data.message);
                }
            }
            else{
                const {data} = await axios.post(backendUrl + "/api/auth/login", {
                    email: email,
                    password: password
                });

                if( data.success){
                    setIsLoggedIn(true);
                    getUserData();
                    navigate("/");
                    toast.success(data.message);
                }
                else{
                    toast.error(data.message);
                }
            }
        }
        catch(err){
            toast.error(err.message);
        }
    }

  return (
    <div className=' flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-200'>

        <img src={assets.logo} className=' absolute left-5 sm:left-20 top-5 sm:w-32 cursor-pointer' alt="" 
            onClick={() => {
                navigate("/");
            }}
        />

        <div className=" bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">

            <h2 className=' text-3xl font-semibold text-white text-center mb-3'>
                {
                    state === "Sign Up" ? "Create Account" : "Log In"
                }
            </h2>

            <p className=' text-center text-sm mb-6'>
                {
                    state === "Sign Up" ? "Create your Account" : "Login to your Account"
                }
            </p>

            <form onSubmit={handleSubmit}>

                { state === "Sign Up" && (<div className=" mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">

                    <img src={assets.person_icon} alt="" />

                    <input type="text" 
                        placeholder='Full Name'
                        className=' bg-transparent outline-none'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                </div>)}

                <div className=" mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">

                    <img src={assets.mail_icon} alt="" />

                    <input type="email" 
                        placeholder='Email id'
                        required
                        className=' bg-transparent outline-none'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                </div>

                <div className=" mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">

                    <img src={assets.lock_icon} alt="" />

                    <input type="password" 
                        placeholder='Password'
                        required
                        className=' bg-transparent outline-none'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                </div>

                <p className=' mb-4 text-indigo-500 cursor-pointer text-right'
                onClick={() => {
                    navigate("/reset-password");
                }}
                >
                    Forgot Password?
                </p>

                <button className='  w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'>
                    {
                        state
                    }
                </button>

            </form>

            {
                state === "Sign Up" ? (
                    <p className=' text-gray-400 text-center text-sm mt-4'>
                        Already have an account?{"  "}
                        <span className=' text-blue-400 cursor-pointer underline' onClick={() => {
                            setState("Log In");
                        }}
                        >Login Here</span>
                    </p>
                ):(
                    <p className=' text-gray-400 text-center text-sm mt-4'>
                        Don't have an account?{"  "}
                        <span className=' text-blue-400 cursor-pointer underline'
                        onClick={() => {
                            setState("Sign Up");
                        }}
                        >Sign up</span>
                    </p>
                )
            }

        </div>

    </div>
  )
}

export default Login