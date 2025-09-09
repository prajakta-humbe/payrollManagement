//Role Based access functinality
const express=require("express");
const router=express.Router();
const authorizeRoles=require("../middlewares/roleMiddleware.js");
const verifyToken= require("../middlewares/authMiddleware.js");
const Employee=require("../models/Employee.js");

//Only admin can access
router.get("/admin",verifyToken,authorizeRoles("admin"),(req,res)=>{
    res.json({message:`Welcome admin`});
})

// GET /api/users/employees => Get all employee details (Admin only)
router.get("/employees", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const employees = await Employee.find(); // fetch all employees
    res.status(200).json({ employees });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//Both admin and staff can access
router.get("/staff",verifyToken,authorizeRoles("admin","staff"),(req,res)=>{
    res.json({message:`Welcome Staff`});
})


//Route to add the employee
router.post("/employees", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const newEmp = new Employee(req.body);
    await newEmp.save();
    res.status(201).json({ message: "Employee added" });
  } catch (err) {
    console.error("Error while adding employee:", err);
    res.status(500).json({ message: "Error adding employee" });
  }
});

//Route to delete the employee
// In employeeRoutes.js or userRoutes.js
router.delete("/employees/:id", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting employee" });
  }
});

module.exports=router;