const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/student_data')
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        // Start server only after database connection
        app.listen(5000, () => {
            console.log('Server running on http://localhost:5000');
        });
    })
    .catch((err) => {
        console.log('MongoDB Connection Error:', err.message);
    });


// 2. Create Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    }
});

// 3. Create Student Model
// Third argument specifies the exact collection name
const Student = mongoose.model('Student', studentSchema, 'Student');


// 4. Home Route
app.get('/', (req, res) => {
    res.redirect('/students');
});


// 5. GET - Display all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// 6. GET - Display student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    }
    catch (err) {
        res.status(400).json({
            message: 'Invalid student ID'
        });
    }
});


// 7. POST - Add a new student
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: 'Student added successfully',
            student: student
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


// 8. PUT - Update student details
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student: student
        });
    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});


// 9. DELETE - Delete student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully',
            student: student
        });
    }
    catch (err) {
        res.status(400).json({
            message: 'Invalid student ID'
        });
    }
});


// 10. Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});