import React from "react";

const Register = () => {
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

{/* Profile Photo Section - Bottom */}
<div className="flex flex-col items-center pt-2 pb-4">

  <div
    className="
      w-20 h-20 rounded-full 
      border border-gray-300/50 
      bg-white/50 backdrop-blur-xl 
      shadow-sm 
      flex items-center justify-center
      overflow-hidden
      mb-3
    "
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/456/456212.png"
      alt="default profile"
      className="w-14 h-14 object-cover opacity-90"
    />
  </div>

  <button
    type="button"
    className="
      px-3 py-1.5 text-xs font-medium
      rounded-lg
      bg-white/70 backdrop-blur-lg
      border border-gray-300/60
      text-gray-700
      hover:bg-white/90 hover:border-gray-400
      transition
    "
  >
    Upload Photo
  </button>
</div>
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
        <form className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600" htmlFor="name">Name</label>
            <input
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
            type="button"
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
      </div>
    </div>
  );
};

export default Register;
