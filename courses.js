const express = require('express');
const router = express.Router();
const Courses = require('../models/CoursesSchema');

// CREATE -> POST /courses
router.post('/', async (req, res) => {
    try {
        const newCourse = await Courses.create(req.body);//
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ ALL -> GET /courses
router.get('/', async (req, res) => {
    const allCourses = await Courses.find();
    res.json(allCourses);
});

// READ ONE -> GET /courses/:id
router.get('/:id', async (req, res) => {
    try {
        const course = await Courses.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(400).json({ message: 'Invalid course id' });
    }
});

// UPDATE -> PUT /courses/:id
router.put('/:id', async (req, res) => {
    try {
        const result = await Courses.updateOne(
            { _id: req.params.id },
            { $set: req.body },
            { runValidators: true }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json({ message: 'Course updated successfully', result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE -> DELETE /courses/:id
router.delete('/:id', async (req, res) => {
    try {
        const result = await Courses.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json({ message: 'Course deleted successfully', result });
    } catch (error) {
        res.status(400).json({ message: 'Invalid course id' });
    }
});

module.exports = router;
