/*import { useState } from "react";

const AddEmployeeForm = ({ onEmployeeAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "staff",
    position: "",
    department: "",
    salary: "",
    attendance: "",
    performanceRating: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token"); // assuming JWT is stored here

    try {
      const res = await fetch("http://localhost:7001/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Employee added successfully");
        onEmployeeAdded(); // to refresh dashboard
      } else {
        alert(data.message || "Failed to add employee");
      }
    } catch (err) {
      alert("Error connecting to server");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md mb-4">
      <div className="grid grid-cols-2 gap-4">
        {["name", "email", "role", "position", "department", "salary", "attendance", "performanceRating"].map((field) => (
          <input
            key={field}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            className="border px-3 py-2 rounded"
            required
          />
        ))}
      </div>
      <button type="submit" className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
        Add Employee
      </button>
    </form>
  );
};

export default AddEmployeeForm;*/
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddEmployeeForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    id:"",
    email: "",
    position: "",
    department: ""   
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:7001/api/users/employees",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      navigate("/admin-dashboard"); // Redirect after success
    } catch (error) {
      console.error("Error adding employee", error);
    }
  };

  return (
  <section className="text-gray-600 body-font relative bg-white">
  <div className="w-2/3 md:w-1/3 container px-5 py-20 mx-auto flex flex-wrap">
    <h2 className="text-black text-lg mb-1 font-medium title-font">Add Employee</h2>
    <form className="flex flex-col md:ml-auto w-full md:py-8 mt-5 md:mt-0" onSubmit={handleSubmit}>
      
      {/* Name */}
      <div className="relative mb-4">
        <label htmlFor="name" className="leading-7 text-sm text-gray-600">
          Name<sup className="text-red-500">*</sup>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8 w-2/3"
          required
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      {/* Name */}
      <div className="relative mb-4">
        <label htmlFor="id" className="leading-7 text-sm text-gray-600">
          Id<sup className="text-red-500">*</sup>
        </label>
        <input
          type="text"
          id="id"
          name="id"
          className="bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8 w-2/3"
          required
          value={formData.id}
          onChange={handleChange}
        />
      </div>

      {/* Email */}
      <div className="relative mb-4">
        <label htmlFor="email" className="leading-7 text-sm text-gray-600">
          Email<sup className="text-red-500">*</sup>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8 w-2/3"
          required
          value={formData.email}
          onChange={handleChange}
        />
      </div>

     

      {/* Position */}
      <div className="relative mb-4">
        <label htmlFor="position" className="leading-7 text-sm text-gray-600">
          Position
        </label>
        <input
          type="text"
          id="position"
          name="position"
          className="bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8 w-2/3"
          value={formData.position}
          onChange={handleChange}
        />
      </div>

      {/* Department */}
      <div className="relative mb-4">
        <label htmlFor="department" className="leading-7 text-sm text-gray-600">
          Department
        </label>
        <input
          type="text"
          id="department"
          name="department"
          className="bg-white rounded border border-gray-300 text-base outline-none text-gray-700 py-1 px-3 leading-8 w-2/3"
          value={formData.department}
          onChange={handleChange}
        />
      </div>
   

    

      {/* Submit Button */}
      <button className="text-white bg-gray-900 border-0 py-2 px-4 focus:outline-none rounded text-lg">
        Add Employee
      </button>

    </form>
  </div>
</section>


  );
};

export default AddEmployeeForm;

