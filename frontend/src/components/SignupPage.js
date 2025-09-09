import { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import Navbar from "./Navbar";
export default function SignUp() {
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    role: "staff",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError(""); // Reset any previous error

  try {
    const response = await fetch("http://localhost:7001/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registration Successful!");
      // Redirect to login page
      window.location.href = "/login"; // or use useNavigate() from react-router
    } else {
      setError(data.message || "Registration failed.");
    }
  } catch (error) {
    setError("Something went wrong. Please try again.");
    console.error("Signup error:", error);
  }
};

  return (
    <>
    <Navbar/>
    <section className="text-gray-600 body-font relative bg-white">
      <div className="w-2/3 md:w-1/3 container px-5 py-20 mx-auto flex flex-wrap">
        <h2 className="text-black text-lg mb-1 font-medium title-font">Sign Up</h2>
        <form className="flex flex-col md:ml-auto w-full md:py-8 mt-5 md:mt-0" onSubmit={handleSubmit}>
          {/* Username */}
          <div className="relative mb-4">
            <label htmlFor="userName" className="leading-7 text-sm text-gray-600">
              Username<sup className="text-red-500">*</sup>
            </label>
            <input
              type="text"
              id="userName"
              name="userName"
              className="w-full bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8"
              required
              value={formData.userName}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="relative mb-4">
            <label htmlFor="password" className="leading-7 text-sm text-gray-600">
              Password<sup className="text-red-500">*</sup>
            </label>
            <div className="flex pr-3 border border-gray-300 rounded bg-white">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                className="w-full rounded text-base outline-none text-gray-700 bg-white py-1 px-3 leading-8"
                required
                value={formData.password}
                onChange={handleChange}
              />
              {showPassword ? (
                <IoEyeOffOutline
                  className="text-red-500 mt-1 h-[2.5rem] w-[1.3rem] cursor-pointer"
                  onClick={() => setShowPassword(false)}
                />
              ) : (
                <IoEyeOutline
                  className="text-indigo-500 mt-1 h-[2.5rem] w-[1.3rem] cursor-pointer"
                  onClick={() => setShowPassword(true)}
                />
              )}
            </div>
          </div>

          {/* Role */}
          <div className="relative mb-10">
            <label htmlFor="role" className="leading-7 text-sm text-gray-600">
              Role<sup className="text-red-500">*</sup>
            </label>
            <select
              id="role"
              name="role"
              className="w-full bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8"
              required
              value={formData.role}
              onChange={handleChange}
            >
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          {/* Submit */}
          <button className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
            Sign Up
          </button>

          {/* Error Display */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </form>
      </div>
    </section>
    </>
    
  );
}
