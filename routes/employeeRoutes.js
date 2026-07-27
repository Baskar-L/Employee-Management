import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
    createEmployee,
    getEmployees,
    getDashboardEmployees,
    updateEmployee,
    deleteEmployee
} from "../controllers/employeeController.js";

const router = express.Router();

// Create Employee
router.post("/", protect, createEmployee);

// Get Employees
router.get("/", protect, getEmployees);

router.get("/dashboard", protect, getDashboardEmployees);

// Update Employee
router.put("/:id", protect, updateEmployee);

// Delete Employee
router.delete("/:id", protect, deleteEmployee);

export default router;