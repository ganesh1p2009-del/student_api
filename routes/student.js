const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student');
const { createStudentValidator } = require('../validators/student');

router.post('/create', createStudentValidator, studentController.createStudent);
router.get('/all', studentController.getStudents);
router.get('/:id', studentController.getStudentById);
router.put('/:id', studentController.updateStudent);
router.delete('/:id',studentController.deleteStudent);

module.exports = router;

