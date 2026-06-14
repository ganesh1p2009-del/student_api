const student = require('../models/student');

// to create a new student
exports.createStudent = async (req, res) => {
    try {
        const { name, rollno, age, email, mobileNumber } = req.body;     


        const newUser = await student.create({
            name,
            rollno,
            age,
            email,
            mobileNumber
        });

        return res.status(201).json({
            message: "Student created",
            data: newUser,
        });
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({   
            message: "Server error",
        });
    }
};

// to get all students
exports.getStudents = async (req, res) => {
    try {
        const students = await student.find();

        return res.status(200).json({
            message: "Students fetched successfully",
            data: students,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error",
        });
    }
};

// to get student by id
exports.getStudentById = async (req, res) => {
    try {
        const studentData = await student.findById(req.params.id);

        if (!studentData) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student fetched successfully",
            data: studentData
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// to update student by id
exports.updateStudent = async (req, res) => {
    try {
        const updatedStudent = await student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// to delete student by id
exports.deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student deleted successfully",
            data: deletedStudent
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};
