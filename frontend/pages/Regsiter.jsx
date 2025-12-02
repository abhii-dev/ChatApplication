import React, { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const Register = () => {

  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();



  const handleSubmit = async(e) =>{
    e.preventDefault();
    try{
      const response = await axios.post(
        `http://localhost:3000/api/auth/register`,
        {name, email ,password},
        { withCredentials: true}
      );
      window.alert("Registerd Successfully");
      navigate("/profilepic")
      console.log(response.data);

    }catch(error){
      console.error(error.message)
      window.alert("Registration Failed")
    }


  }
  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center bg-linear-to-br from-[#eef1f6] to-[#d7dce3] px-4 relative">

      {/* soft background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#b8c4f533] blur-[120px] opacity-50"></div>
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[500px] h-[250px] bg-[#c9ffe833] blur-[160px] opacity-40"></div>
      </div>

      {/* card */}
      <div className="relative z-10 w-full max-w-md bg-white/50 backdrop-blur-xl border border-white/40 shadow-xl rounded-2xl p-10">

        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-semibold text-gray-800 tracking-tight">
            Create an account
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Join us to continue
          </p>
        </header>

        {/* OAuth Buttons */}
        <div className="space-y-3 mb-6">
          {/* Google */}
          <button
            type="button"
            className="
              w-full flex items-center justify-center gap-3
              py-3 rounded-xl bg-white border border-gray-300
              shadow-sm hover:bg-gray-50 transition
            "
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            <span className="text-gray-700 font-medium">Continue with Google</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            className="
              w-full flex items-center justify-center gap-3
              py-3 rounded-xl bg-gray-900 text-white
              shadow-sm hover:bg-gray-800 transition
            "
          >
            <img
              src="https://www.svgrepo.com/show/512317/github-142.svg"
              alt="github"
              className="w-5 h-5 invert"
            />
            <span className="font-medium">Continue with GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="h-px bg-gray-300 flex-1"></div>
          <span className="text-xs text-gray-500">OR</span>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600" htmlFor="name">Name</label>
            <input
              value={name}
              onChange={(e)=> setname(e.target.value)}
              name="name"
              type="text"
              placeholder="Name"
              className="
                mt-2 w-full px-4 py-3 rounded-xl
                bg-white/70 border border-gray-300
                shadow-sm
                focus:ring-2 focus:ring-[#8ca6ff]/40
                focus:border-transparent
                outline-none transition
              "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600" htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => setemail(e.target.value)}
              name="email"
              type="email"
              placeholder="example@gmail.com"
              className="
                mt-2 w-full px-4 py-3 rounded-xl
                bg-white/70 border border-gray-300
                shadow-shadow-sm
                focus:ring-2 focus:ring-[#6edcff]/40
                focus:border-transparent
                outline-none transition
              "
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600" htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              name="password"
              type="password"
              placeholder="••••••••"
              className="
                mt-2 w-full px-4 py-3 rounded-xl
                bg-white/70 border border-gray-300
                shadow-sm
                focus:ring-2 focus:ring-[#c89cff]/40
                focus:border-transparent
                outline-none transition
              "
            />
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            className="
              w-full py-3 rounded-xl font-semibold
              bg-gray-900 hover:bg-gray-800
              text-white shadow-md hover:shadow-lg
              transition
            "
          >
            Create Account
          </button>
        </form>
        <div>
         <p className="text-center text-sm text-gray-600 mt-3"
          onClick={() => navigate("/login")}>
            Already have an account?{" "}
            <span className="text-gray-900 font-medium hover:underline cursor-pointer">
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
