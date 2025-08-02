import React, { useState, useContext } from "react";
import logo from "../assets/logo.svg";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContextData } from "../context/AuthContext";

const SignUp = () => {
  const { serverUrl } = useContext(AuthContextData); // Optional usage
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
  });

  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(""); // Clear error while typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Clear old error

    try {
      const { firstName, lastName, userName, email, password } = formData;

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup", // or `${serverUrl}/api/auth/signup`
        {
          firstName,
          lastName,
          userName,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Signup Success:", res.data);

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        userName: "",
        email: "",
        password: "",
      });
      setKeepSignedIn(false);

      // Redirect to login page
      navigate("/login");
    } catch (err) {
      console.error("Signup Error:", err.response?.data || err.message);
      setError(
        err.response?.data?.message ||
          "Something went wrong during signup. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white min-h-screen flex flex-col items-center justify-center p-6">
      <img src={logo} alt="App Logo" className="mb-6 w-28 h-auto" />

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[450px] flex flex-col gap-5 border border-[#ccc] p-6 rounded-md shadow-md"
      >
        {/* Error Message */}
        {error && (
          <p className="text-red-600 text-sm text-center -mt-2 -mb-2">
            {error}
          </p>
        )}

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
          className="border border-[#ccc] rounded-md p-3 text-[16px]"
          disabled={loading}
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
          className="border border-[#ccc] rounded-md p-3 text-[16px]"
          disabled={loading}
        />

        <input
          type="text"
          name="userName"
          placeholder="Username"
          value={formData.userName}
          onChange={handleChange}
          required
          className="border border-[#ccc] rounded-md p-3 text-[16px]"
          disabled={loading}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="border border-[#ccc] rounded-md p-3 text-[16px]"
          disabled={loading}
        />

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border border-[#ccc] rounded-md p-3 pr-16 text-[16px]"
            disabled={loading}
          />
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 cursor-pointer text-sm"
            onClick={() => setShow((prev) => !prev)}
          >
            {show ? "Hide" : "Show"}
          </span>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={keepSignedIn}
            onChange={() => setKeepSignedIn((prev) => !prev)}
            className="w-4 h-4"
            disabled={loading}
          />
          Keep me signed in
        </label>

        <button
          type="submit"
          className="w-full bg-[#0088ff] text-white p-3 rounded-md hover:bg-blue-600 transition-all"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>

        <p className="text-[14px] text-center">
          Already have an account?{" "}
          <span
            className="text-[#0088ff] cursor-pointer underline"
            onClick={() => navigate("/login")}
          >
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
