import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddSalary = () => {
  
  const navigate=useNavigate();

  const [form, setForm] = useState({
    
    employee: '',
    basicSalary: '',
    allowances: '',
    deductions: '',
    payDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:7001/api/salary/add",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      navigate("/admin-dashboard"); // Redirect after success
    } catch (error) {
      console.error("Error adding Salary", error);
    }
  };

  return (
    <div className="bg-white p-8 rounded shadow max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-6">Add New Salary</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Department & Employee */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          

          <select name="employee" value={form.employee} onChange={handleChange}>
  <option value="">Select Employee</option>
  {employees.map(emp => (
    <option key={emp._id} value={emp._id}>
      {emp.name}
    </option>
  ))}
</select>

        </div>

        {/* Salary & Allowances */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">Basic Salary</label>
            <input
              type="number"
              name="basicSalary"
              value={form.basicSalary}
              onChange={handleChange}
              placeholder="Insert Salary"
              className="w-full border border-gray-300 px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Allowances</label>
            <input
              type="number"
              name="allowances"
              value={form.allowances}
              onChange={handleChange}
              placeholder="Monthly Allowances"
              className="w-full border border-gray-300 px-4 py-2 rounded"
            />
          </div>
        </div>

        {/* Deductions & Pay Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">Deductions</label>
            <input
              type="number"
              name="deductions"
              value={form.deductions}
              onChange={handleChange}
              placeholder="Monthly Deductions"
              className="w-full border border-gray-300 px-4 py-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Pay Date</label>
            <input
              type="date"
              name="payDate"
              value={form.payDate}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Add Salary
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSalary;
