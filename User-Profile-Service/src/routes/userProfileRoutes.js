const express = require('express');
const router = express.Router();

const { validateToken } = require('../middleware/authMiddleware');
const { UpdateStudentProfile, getAllStudents, getSingleStudent, deleteStudent } = require('../controllers/ManageStudentProfile');
const { UpdateTeacherProfile } = require('../controllers/ManageTeacherProfile');
const { UpdateAdminProfile } = require('../controllers/ManageAdminProfile');
const { multerMiddleware } = require('../middleware/multerMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { uploadMedia, DeleteMedia } = require('../controllers/UploadImage');


router.use(validateToken);


router.put('/student-profile', UpdateStudentProfile);
router.put('/teacher-profile', UpdateTeacherProfile);
router.put('/admin-profile', adminMiddleware, UpdateAdminProfile);

router.get('/getAllStudents', getAllStudents);
router.get('/Students/:id', getSingleStudent);
router.delete('/delete/:id', deleteStudent);

router.post('/upload', multerMiddleware, uploadMedia);
router.put('/delete-profile', DeleteMedia);



module.exports = router;
