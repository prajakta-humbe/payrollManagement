import React, { useEffect, useState } from 'react';
import axios from 'axios';

const EmployeeDashboard = () => {
  /*const [payrollDetails, setPayrollDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSalaryDetails, setShowSalaryDetails] = useState(false); // New state to control salary details visibility

  useEffect(() => {
    const fetchPayrollDetails = async () => {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        setError('No user ID found. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:5000/employee/${userId}`);
        setPayrollDetails(response.data);
      } catch (error) {
        setError('Error fetching payroll details');
      } finally {
        setLoading(false);
      }
    };

    fetchPayrollDetails();
  }, []);

  const toggleSalaryDetails = () => {
    setShowSalaryDetails((prev) => !prev); // Toggle salary details visibility
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!payrollDetails) {
    return <div>No payroll details found.</div>;
  }

  // Format the salary values
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };*/

  return (
   <div>
    <h2>hello</h2>
   </div>
  );
};

export default EmployeeDashboard;
