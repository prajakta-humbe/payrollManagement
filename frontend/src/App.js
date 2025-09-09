import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import LoginForm from './components/LoginPage';
import SignUpForm from "./components/SignupPage.js";
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import Features from './Features';
import AddEmployeeForm from './components/AddEmployeeForm.jsx';
import EmployeeDetails from './components/EmployeeDetails.js';
import AddSalary from './components/AddSalary.js';
function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<LoginForm />} />
         <Route path='/signUp' element={<SignUpForm />} />
        <Route path='/features' element={<Features />} />
        <Route path='/admin-dashboard' element={<AdminDashboard />} />
        <Route path='/staff-dashboard' element={<EmployeeDashboard />} />
        <Route path="/add-employee" element={<AddEmployeeForm />} />
        <Route path="/employee" element={<EmployeeDetails />} />
        <Route path="/addSalary" element={<AddSalary />} />
      </Routes>
    </>
  );
}

export default App;
