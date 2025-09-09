import React, { useState } from 'react';
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { jwtDecode } from "jwt-decode";
import Navbar from './Navbar';
const LoginForm = () => {
  const [userName, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const [showPasswords, setShowPasswords] = useState({
    password: false
  });

  const toggleVisibility = (field) => {
    setShowPasswords((prevState) => ({
      ...prevState,
      [field]: !prevState[field]
    }));
  };

  const changeUsername = (event) => {
    setUsername(event.target.value); 
  };

  const changePassword = (event) => {
    setPassword(event.target.value); 
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:7001/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userName, password }),
    });

    const data = await response.json();

    if (response.ok) {
      // Store token
      localStorage.setItem("token", data.token);

      // Decode token to get role
      const decoded = jwtDecode(data.token);

      const role = decoded.role;

      // Redirect based on role
      if (role === "admin") {
        window.location.href = "/admin-dashboard";
      } else if (role === "staff") {
        window.location.href = "/staff-dashboard";
      } else {
        window.location.href = "/"; // default or error page
      }
    } else {
      setError(data.message || "Login failed.");
    }
  } catch (error) {
    console.error("Login error:", error);
    setError("Something went wrong.");
  }
};
  
  return (
   <>
   <Navbar/>
    <section className="text-gray-600 body-font relative bg-white">
      <div className="w-2/3 md:w-1/3 container px-5 py-20 mx-auto flex flex-wrap">
        <h2 className="text-black text-lg mb-1 font-medium title-font">Log In</h2>
        <form className="flex flex-col md:ml-auto w-full md:py-8 mt-5 md:mt-0" onSubmit={handleLogin}>
          <div className="relative mb-4">
            <label htmlFor="userName" className="leading-7 text-sm text-gray-600">Username<sup className='text-red-500'>*</sup></label>
            <input type="text"
              id="userName"
              name="userName"
              className="w-full bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8"
              required
              value={userName}
              onChange={changeUsername}
            />
          </div>
          <div className="relative mb-10">
            <label htmlFor="password" className="leading-7 text-sm text-gray-600">Password<sup className='text-red-500'>*</sup></label>
            <div className='flex pr-3 border border-gray-300 rounded bg-white'>
              <input
                type={showPasswords.password ? "text" : "password"}
                id="password"
                name="password"
                className="w-full rounded text-base outline-none text-gray-700 bg-white py-1 px-3 leading-8"
                required
                value={password}
                onChange={changePassword}
              />
              {showPasswords.password ? (
                <IoEyeOffOutline className='text-red-500 mt-1 h-[2.5rem] w-[1.3rem] cursor-pointer' onClick={() => toggleVisibility('password')} />
              ) : (
                <IoEyeOutline className='text-indigo-500 mt-1 h-[2.5rem] w-[1.3rem] cursor-pointer' onClick={() => toggleVisibility('password')} />
              )}
            </div>
          </div>
          <button className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Log In</button>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>} 
        </form>
      </div>
    </section>
   </>
  );
};

export default LoginForm;
