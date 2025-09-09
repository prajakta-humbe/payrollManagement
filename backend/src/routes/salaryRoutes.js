const express=require("express");
const router=express.Router();
const authorizeRoles=require("../middlewares/roleMiddleware.js");
const verifyToken= require("../middlewares/authMiddleware.js");
const addSalary=require("../controllers/salaryController.js");


router.post("/add",verifyToken,authorizeRoles("admin"),addSalary);

module.exports=router;