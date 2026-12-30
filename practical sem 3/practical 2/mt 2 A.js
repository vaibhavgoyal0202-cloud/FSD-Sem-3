const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/studentDB')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Student Model
const Student = mongoose.model('Student', studentSchema, 'students');

// Perform CRUD Operations
async function performOperations() {
    try {

        // 1. Insert 5 Student Records
        await Student.insertMany([
            { name: "Rahul", age: 19, course: "BTech" },
            { name: "Aman", age: 21, course: "BCA" },
            { name: "Priya", age: 22, course: "BTech" },
            { name: "Sneha", age: 20, course: "MCA" },
            { name: "Rohit", age: 23, course: "BTech" }
        ]);

        console.log("5 Students Inserted Successfully");

        // 2. Find Students Older Than 20
        const students = await Student.find({ age: { $gt: 20 } });

        console.log("Students Older Than 20:");
        console.log(students);

        // 3. Update Student Age Using $set
        await Student.updateOne(
            { name: "Rahul" },
            { $set: { age: 21 } }
        );

        console.log("Student Age Updated Successfully");

        // 4. Delete One Student
        await Student.deleteOne({ name: "Sneha" });

        console.log("Student Deleted Successfully");

        // Display Final Records
        const allStudents = await Student.find();

        console.log("Final Student Records:");
        console.log(allStudents);

    }
    catch (error) {
        console.log(error);
    }
    finally {
        await mongoose.connection.close();
    }
}

performOperations();