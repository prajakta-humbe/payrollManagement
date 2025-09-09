import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Employee', path: '/employee' },
    { name: 'AddEmployee', path: '/add-employee' },
    { name: 'Attendance', path: '/attendance' },
    { name: 'Leave', path: '/leave' },
    { name: 'Salary', path: '/addsalary' },
  ];

  return (
    <div className="w-40 text-white flex flex-col p-6 bg-gray-800 min-h-screen">
      <h2 className="text-2xl font-bold mb-8">Employee MS</h2>
      <nav className="flex flex-col space-y-4">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`text-left block px-3 py-2 rounded hover:bg-gray-700 ${
              item.name === 'Employee' ? 'bg-teal-500' : ''
            }`}
          >
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
