const Admin = require('../models/AdminModel');
const Teacher = require('../models/TeacherModel');
const Student = require('../models/StudentModel');
const logger = require('../utils/logger');
const { validationConsumedUser } = require('../utils/validation');
const { invalidatePostCache } = require('../middleware/RedisMiddleware');
const handleConsumedUser = async (userData) => {
    try {

        const { userId, userName, userEmail, userRole } = userData;
        if (!userId || !userEmail || !userName) {
            logger.warn("Invalid user data received");
        }

        const { error } = validationConsumedUser(userData);

        if (error) {
            logger.warn(`Validation error: ${error.details[0].message}`);
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }


        switch (userRole) {
            case 'admin':
                await Admin.create({
                    adminId: userId,
                    name: userName,
                    email: userEmail
                });
                break;

            case 'teacher':
                await Teacher.create({
                    teacherId: userId,
                    name: userName,
                    email: userEmail
                });
                break;

            case 'student':
                await Student.create({
                    studentId: userId,
                    name: userName,
                    email: userEmail
                });
                break;

            default:
                throw new Error(`Unknown role received : ${userRole}`);
        }
        await invalidatePostCache();
        logger.info(`User stored in ${userRole} collection`);

    } catch (e) {
        logger.error(`Error handeling consumed user:`);
        console.log(e);
    }
}


const handleClassNameOfStudent = async (studentData) => {
    try {
        const { students, className } = studentData;
        const updateStudentClass = await Student.updateMany(
            { studentId: { $in: students } },
            { $set: { className: className } }
        );
        if (updateStudentClass) {
            logger.info('Student Added to the class');
        } else {
            logger.error('Error while adding student to the class');
        }

    } catch (e) {
        logger.error(`Error handeling handleClassOfStudent:`);
        console.log(e);
    }
}



const handleRemovedStudentFromClass = async (studentData) => {
    try {
        const { students } = studentData;


        const removedStudents = await Student.updateMany(
            { studentId: { $in: students } },
            { $set: { className: null } },
            { new: true }
        );
        if (removedStudents.modifiedCount > 0) {
            logger.info('Students removed from the class successfully');
        } else {
            logger.warn('No students were removed from the class');
        }
    } catch (e) {
        logger.error(`Error handling handleRemovedStudentFromClass: ${e.message}`);
        console.error(e);
    }
};


module.exports = { handleConsumedUser, handleClassNameOfStudent, handleRemovedStudentFromClass };