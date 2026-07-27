import Employee from "../models/Employee.js";


// ==========================================
// Create Employee
// POST /api/employees
// Private
// ==========================================

export const createEmployee = async (req, res) => {
    try {

        const {
            name,
            email,
            department,
            designation,
            status,
            joiningDate
        } = req.body;

        // Required Validation
        if (
            !name ||
            !email ||
            !department ||
            !designation ||
            !status ||
            !joiningDate
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format"
            });
        }

        // Status Validation
        const validStatus = ["Active", "Inactive"];

        if (!validStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee status"
            });
        }

        // Duplicate Email Check
        const existingEmployee = await Employee.findOne({
            email
        });

        if (existingEmployee) {
            return res.status(400).json({
                success: false,
                message: "Employee email already exists"
            });
        }

        // Create Employee
        const employee = await Employee.create({
            name,
            email,
            department,
            designation,
            status,
            joiningDate
        });

        return res.status(201).json({
            success: true,
            message: "Employee created successfully",
            employee
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// ==========================================
// Get Employees
// GET /api/employees
// Private
// Search + Filter + Pagination
// ==========================================

export const getEmployees = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const department = req.query.department || "";

        const status = req.query.status || "";

        const fromDate = req.query.fromDate || "";

        const toDate = req.query.toDate || "";

        let query = {};

        // Search
        if (search) {

            query.$or = [

                {
                    name: {
                        $regex: search,
                        $options: "i"
                    }
                },

                {
                    email: {
                        $regex: search,
                        $options: "i"
                    }
                }

            ];

        }

        // Department Filter
        if (department) {

            query.department = department;

        }

        // Status Filter
        if (status) {

            query.status = status;

        }


        // Joining Date Filter

        if (fromDate || toDate) {

            query.joiningDate = {};

            if (fromDate) {

                query.joiningDate.$gte = new Date(fromDate);

            }

            if (toDate) {

                const endDate = new Date(toDate);

                endDate.setHours(23, 59, 59, 999);

                query.joiningDate.$lte = endDate;

            }

        }

        const totalEmployees = await Employee.countDocuments(query);

        const employees = await Employee.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({

            success: true,

            currentPage: page,

            totalPages: Math.ceil(totalEmployees / limit),

            totalEmployees,

            employees

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }
};



export const getDashboardEmployees = async (req, res) => {

    try {

        const employees = await Employee.find();

        res.json({
            success: true,
            employees
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};



// ==========================================
// Update Employee
// PUT /api/employees/:id
// Private
// ==========================================

export const updateEmployee = async (req, res) => {

    try {

        const { id } = req.params;

        const {

            name,
            email,
            department,
            designation,
            status,
            joiningDate

        } = req.body;

        if (

            !name ||

            !email ||

            !department ||

            !designation ||

            !status ||

            !joiningDate

        ) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            return res.status(400).json({

                success: false,

                message: "Invalid email format"

            });

        }

        const duplicateEmail =
            await Employee.findOne({

                email,

                _id: { $ne: id }

            });

        if (duplicateEmail) {

            return res.status(400).json({

                success: false,

                message: "Employee email already exists"

            });

        }

        const employee =
            await Employee.findByIdAndUpdate(

                id,

                {

                    name,

                    email,

                    department,

                    designation,

                    status,

                    joiningDate

                },

                {

                    new: true,

                    runValidators: true

                }

            );

        if (!employee) {

            return res.status(404).json({

                success: false,

                message: "Employee not found"

            });

        }

        return res.status(200).json({

            success: true,

            message: "Employee updated successfully",

            employee

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ==========================================
// Delete Employee
// DELETE /api/employees/:id
// Private
// ==========================================

export const deleteEmployee = async (req, res) => {

    try {

        const { id } = req.params;

        const employee =
            await Employee.findById(id);

        if (!employee) {

            return res.status(404).json({

                success: false,

                message: "Employee not found"

            });

        }

        await Employee.findByIdAndDelete(id);

        return res.status(200).json({

            success: true,

            message: "Employee deleted successfully"

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};