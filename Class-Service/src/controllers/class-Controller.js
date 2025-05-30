const logger = require('../utils/logger');
const Class = require('../models/classModel');
const { publishEvent } = require('../utils/rabbitmq');

const createClass = async (req, res) => {
    try {
        const teacherId = req.user.userId;
        if (!teacherId) {
            logger.warn('Teacher doesnot exist');
            res.status(404).json({
                success: false,
                message: "Teacher doesn't exist"
            });
        }

        const { className, subject, section, academicYear, } = req.body;

        const newClass = await Class.create({
            className,
            subject,
            section,
            academicYear,
            createdBy: teacherId
        })

        if (newClass) {

            logger.info('class created successfully');
            res.status(201).json({
                success: true,
                message: "Class created successfully",

            })
        } else {
            logger.error('Error while creating class');
            res.status(400).json({
                success: false,
                message: "Error while creating class"
            })
        }


    } catch (error) {
        logger.error('Error during creating class', error);
        res.status(500).json({
            success: false,
            message: "Error during creating class"
        })
    }
}

const addStudentsToClass = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);
        const { students } = req.body;
        console.log(students);
        const updatedClass = await Class.findByIdAndUpdate(
            id,
            { $addToSet: { students: { $each: students } } },
            { new: true }
        )

        if (updatedClass) {
            logger.info('students added to the class successfully');
            res.status(201).json({
                success: true,
                message: "students added to the class successfully"
            });


            //publish addedStudent to the User Profile section->
            await publishEvent('student.added', {
                students: students,
                className: updatedClass.className.toString()
            })

        } else {
            logger.error(' Error while  added students to the class ');
            res.status(404).json({
                success: false,
                message: "Error while  added students to the class"
            })
        }


    } catch (error) {
        logger.error('Internal server error at addStudentsToClass');
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error during adding students to  class"
        })
    }
}

const removeStudentsFromClass = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);
        const { students } = req.body;
        console.log(students);
        const deletedStudents = await Class.findByIdAndUpdate(
            id,
            {
                $pull: {
                    students: { $in: students }
                }
            },
            { new: true }
        );

        if (deletedStudents) {
            logger.info(`Students removed from the class with id ${students}`);
            res.status(200).json({
                success: true,
                message: "Student removed from the class"
            });

            //event published to remove student from the class
             await publishEvent('student.removed', {
                students: students,
            })

        } else {
            logger.error(`Failed to delete the student`);
            res.status(404).json({
                success: false,
                message: "Failed to remove student from the class"
            })
        }

    } catch (error) {
        logger.error('Internal server error', error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

const getAllClasses = async (req, res) => {
    try {
        const allClasses = await Class.find({});
        logger.info('Successfully fetched all the classes');

        res.status(200).json({
            success: true,
            data: allClasses
        });
    } catch (error) {
        logger.error('Internal server error at getAllClasses:', error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = { createClass, addStudentsToClass, removeStudentsFromClass, getAllClasses };