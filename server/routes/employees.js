const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Employee = require('../models/Employee');

// Middleware to check if user is admin
const adminAuth = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Access denied. Admin only.' });
    }
    next();
};

// @route   GET api/employees
// @desc    Get all employees
// @access  Private (User or Admin)
router.get('/', auth, async (req, res) => {
    try {
        const employees = await Employee.find().sort({ createDate: -1 });
        res.json(employees);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/employees
// @desc    Create a new employee
// @access  Private (Admin only)
router.post('/', [auth, adminAuth], async (req, res) => {
    const { name, email, mobile, designation, gender, course, image } = req.body;

    try {
        // Check if email already exists
        let employee = await Employee.findOne({ email });
        if (employee) {
            return res.status(400).json({ msg: 'Employee with this email already exists' });
        }

        employee = new Employee({
            name,
            email,
            mobile,
            designation,
            gender,
            course,
            image
        });

        const newEmployee = await employee.save();
        res.json(newEmployee);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/employees/:id
// @desc    Update employee
// @access  Private (Admin only)
router.put('/:id', [auth, adminAuth], async (req, res) => {
    const { name, email, mobile, designation, gender, course, image } = req.body;

    // Build object
    const employeeFields = {};
    if (name) employeeFields.name = name;
    if (email) employeeFields.email = email;
    if (mobile) employeeFields.mobile = mobile;
    if (designation) employeeFields.designation = designation;
    if (gender) employeeFields.gender = gender;
    if (course) employeeFields.course = course;
    if (image) employeeFields.image = image;

    try {
        let employee = await Employee.findById(req.params.id);

        if (!employee) return res.status(404).json({ msg: 'Employee not found' });

        employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { $set: employeeFields },
            { new: true }
        );

        res.json(employee);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/employees/:id
// @desc    Delete employee
// @access  Private (Admin only)
router.delete('/:id', [auth, adminAuth], async (req, res) => {
    try {
        let employee = await Employee.findById(req.params.id);

        if (!employee) return res.status(404).json({ msg: 'Employee not found' });

        await Employee.findByIdAndDelete(req.params.id);

        res.json({ msg: 'Employee removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
