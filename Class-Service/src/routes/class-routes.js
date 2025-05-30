const express = require('express');
const { validateToken } = require('../middleware/authMiddleware');
const { teacherMiddleware } = require('../middleware/teacherMiddleware');
const { createClass, addStudentsToClass, removeStudentsFromClass, getAllClasses } = require('../controllers/class-Controller');
const router = express.Router();

router.use(validateToken);
router.use(teacherMiddleware);

router.post('/create', createClass);
router.put('/addStudents/:id', addStudentsToClass);
router.put('/removeStudents/:id', removeStudentsFromClass);
router.get('/getAllClasses', getAllClasses);


module.exports = router;