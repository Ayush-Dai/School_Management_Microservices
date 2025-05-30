const logger = require('../utils/logger');
const Teacher = require('../models/TeacherModel');

const UpdateTeacherProfile = async (req, res) => {
    try {
        const { phone, department, subjects } = req.body;

        const userId = req.user?.userId;
        console.log(userId);
        if (!userId) {
            logger.warn(`Unauthorized update attempt`);
            return res.status(401).json({
                message: "Unauthorized. please login",
                success: false
            })
        }

        const updatedTeacher = await Teacher.findOneAndUpdate(
            { teacherId: userId },
            { phone, department, subjects },
            { new: true, runValidators: true }
        );

        if (!updatedTeacher) {
            logger.warn(`No Teacher found with ID: ${userId}`);
            return res.status(404).json({
                message: "Teacher not found",
                success: false
            });
        }

        logger.info(`Teacher profile updated for ID: ${userId}`);
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            student: updatedTeacher
        });




    } catch (error) {
        logger.error('Error Updating Teacher', error)
        res.status(500).json({
            success: false,
            message: 'Error Updating Teacher'
        })
    }
}

module.exports = { UpdateTeacherProfile }