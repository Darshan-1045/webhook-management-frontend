import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { loginUser } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);

      localStorage.setItem("token", response.token);

      toast.success("Login successful");

      navigate("/");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900 px-4">
      
      <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-8">
        
        <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Login to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:scale-[1.02] transition-all duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-400 hover:text-purple-400 transition"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;