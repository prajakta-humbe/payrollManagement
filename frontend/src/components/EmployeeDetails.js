import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const EmployeeDetails = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:7001/api/users/employees', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees(res.data.employees);
    } catch (err) {
      console.error("Failed to fetch employees", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleEdit = (employeeId) => {
    // Navigate to edit form or open modal
    alert(`Edit employee with ID: ${employeeId}`);
  };

   const handleDelete = async (employeeId) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:7001/api/users/employees/${employeeId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees((prev) => prev.filter(emp => emp._id !== employeeId));
    } catch (err) {
      alert("Failed to delete employee");
      console.error(err);
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-600 rounded-lg shadow">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Id</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Position</th>
              <th className="py-3 px-4 text-left">Department</th>
              <th className="py-3 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-t border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-4">{emp.name}</td>
                 <td className="py-3 px-4">{emp.id}</td>
                <td className="py-3 px-4">{emp.email}</td>
                <td className="py-3 px-4">{emp.position || '-'}</td>
                <td className="py-3 px-4">{emp.department || '-'}</td>
                 <td className="border px-4 py-2 space-x-2">
                <button
                  className="bg-yellow-600 text-white px-3 py-1 rounded"
                  onClick={() => handleEdit(emp._id)}
                >
                  Salary
                </button>
                <button
                  className="bg-indigo-600 text-white px-3 py-1 rounded"
                  onClick={() => handleEdit(emp._id)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeDetails;
