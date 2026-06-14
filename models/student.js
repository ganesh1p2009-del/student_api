const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    rollno: Number,
    age: Number,
    email: String,
    mobileNumber: String,
}, {
    timestamps: true,
    collection: 'student_coll',
});

const student = mongoose.model('student_coll', studentSchema);

module.exports = student;

