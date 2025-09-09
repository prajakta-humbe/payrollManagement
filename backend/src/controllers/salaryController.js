const Salary = require("../models/salaryModel");
const Employee = require("../models/Employee");

const addSalary = async (req, res) => {
    try {
        const { employeeId, basicSalary, allowances, deductions, payDate } = req.body;

        // Check if employee exists
        const employee = await Employee.findById(employeeId);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        // Calculate net salary
        const netSalary = (basicSalary + (allowances || 0)) - (deductions || 0);

        const salary = new Salary({
            employee: employeeId,
            basicSalary,
            allowances,
            deductions,
            netSalary,
            payDate
        });

        await salary.save();

        res.status(201).json({
            message: "Salary record added successfully",
            salary
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = addSalary;
