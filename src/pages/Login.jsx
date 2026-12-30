
import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-extrabold text-orange-500 text-center mb-3">
          Cravings
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Login to continue your delicious journey.
        </p>

        <form className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-orange-500" />
              Remember me
            </label>

            <a href="#" className="text-orange-500 hover:underline">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 text-sm mt-7">
          Don't have an account?
          <Link to="/register" className="text-orange-500 font-semibold ml-1">
            Register Now
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-gray-500 text-sm mt-5 hover:text-orange-500"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
