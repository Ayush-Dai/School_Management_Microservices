const logger = require('../utils/logger');
const Student = require('../models/StudentModel');
const { setCache, getCache, invalidatePostCache } = require('../middleware/RedisMiddleware');
const { publishEvent } = require('../utils/rabbitmq');

const UpdateStudentProfile = async (req, res) => {
    try {
        const { rollNo, dateOfBirth, gender, address, phone, className, section } = req.body;
        const userId = req.user?.userId;
        // console.log(userId);
        if (!userId) {
            logger.warn(`Unauthorized update attempt`);
            return res.status(401).json({
                message: "Unauthorized. please login",
                success: false
            })
        }

        const updatedStudent = await Student.findOneAndUpdate(
            { studentId: userId },
            { rollNo, dateOfBirth, gender, address, phone, className, section },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            logger.warn(`No student found with ID: ${userId}`);
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }

        logger.info(`Student profile updated for ID: ${userId}`);
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            student: updatedStudent
        });




    } catch (error) {
        logger.error('Error Updating Student', error)
        res.status(500).json({
            success: false,
            message: 'Error Updating Student'
        })
    }
}

const getAllStudents = async (req, res) => {
    try {
        const userId = req.user?.userId;
        // console.log(userId);
        if (!userId) {
            logger.warn(`Unauthorized access attempt`);
            return res.status(401).json({
                message: "Unauthorized. please login",
                success: false
            })
        }

        const cachKey = `userProfile:getAllStudents`;
        const cachedStudents = await getCache(cachKey);

        if (cachedStudents) {
            return res.json(cachedStudents);
        }

        const studentsDetails = await Student.find({}).sort({ name: 1 })
        const totalNoOfStudents = await Student.countDocuments();

        if (!studentsDetails) {
            logger.warn(`no student found`);
            return res.status(400).json({
                success: false,
                message: "Student doens't found"
            })
        }

        const result = {
            studentsDetails,
            totalStudents: totalNoOfStudents
        };

        await setCache(cachKey, 300, result);

        res.json(result);


    }

    catch (error) {
        logger.error('Error getting Student', error)
        res.status(500).json({
            success: false,
            message: 'Error getting Student'
        })
    }
}

const getSingleStudent = async (req, res) => {
    try {
        const studentId = req.params.id;


        const cachKey = `userProfile:getSingleStudent`;
        const cachedStudents = await getCache(cachKey);

        if (cachedStudents) {
            return res.json(cachedStudents);
        }

        const studentById = await Student.findOne({ studentId });


        if (!studentById) {
            return res.status(404).json({
                success: true,
                message: "Unable to find the student"
            })
        }

        await setCache(cachKey, 300, studentById);
        res.json(studentById);


    } catch (error) {
        logger.error('Error fetching  student by id', error)
        res.status(500).json({
            success: false,
            message: "Error fetching  student"
        })
    }
}

const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id;

        const studentById = await Student.findOneAndDelete({ studentId });

        if (!studentById) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        //publish student delete method->
        await publishEvent('student.deleted', {
            studentId: studentId.toString()
        })

        await invalidatePostCache();

        res.json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        logger.error('Error while deleting student', error);
        res.status(500).json({
            success: false,
            message: "Error while deleting student"
        });
    }
};


module.exports = { UpdateStudentProfile, getAllStudents, getSingleStudent, deleteStudent }