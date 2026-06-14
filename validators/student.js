const { body } = require('express-validator');

const createStudentValidator = [
    body('email').isEmail().withMessage('Please provide a valid email')  
    .notEmpty().withMessage('Email is required'),

    body('name').notEmpty().withMessage('Name is required'),

    body('rollno').notEmpty().withMessage('roll number is required')
    .isInt({min :1}).withMessage('roll number must be a positive integer'),

    body('age').notEmpty().withMessage('Age is required')
    .isInt({min :1}).withMessage('Age must be a positive integer'),

    body('mobileNumber').isMobilePhone().withMessage('Please provide a valid mobile number')
    .notEmpty().withMessage('Mobile number is required'),

    body('role').isIn(['admin', 'user']).withMessage('Role must be either admin or user')
    .notEmpty().withMessage('Role is required'),
];

module.exports = {
    createStudentValidator,
}
