const mongoose = require("mongoose");

const coursesSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructorName: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  enrolledStudents: { type: Number, default: 0 }
});

// Export the Model (NOT the schema)
module.exports = mongoose.model("Courses", coursesSchema);
