const ImageMedia = require('../models/ImageModel');
const Student = require('../models/StudentModel');
const Teacher = require('../models/TeacherModel');
const Admin = require('../models/AdminModel');
const { uploadToCloudinary, deleteMediaFromCloudinary } = require('../utils/cloudinary');
const logger = require('../utils/logger');

const uploadMedia = async (req, res) => {
    logger.info("Starting media upload");
    try {
        if (!req.file) {
            logger.error("No image found. Please try adding an image and try again.");
            return res.status(400).json({
                success: false,
                message: "No image found. Please try adding an image and try again."
            });
        }

        const { originalname, mimetype, buffer } = req.file;
        const { userId, userRole } = req.user;

        logger.info(`File details: name=${originalname}, type=${mimetype}`);
        logger.info('Uploading to Cloudinary...');

        const cloudinaryUploadResult = await uploadToCloudinary(req.file);
        logger.info(`Cloudinary upload successful. Public ID: ${cloudinaryUploadResult.public_id}`);

        const newlyCreatedMedia = new ImageMedia({
            publicId: cloudinaryUploadResult.public_id,
            originalName: originalname,
            mimeType: mimetype,
            url: cloudinaryUploadResult.secure_url,
            userId
        });

        await newlyCreatedMedia.save();

        //save the image url into particular database models

        let updateResult = null;

        if (userRole === 'admin') {
            updateResult = await Admin.findOneAndUpdate(
                { adminId: userId },
                { imageUrl: cloudinaryUploadResult.secure_url },
                { new: true }
            );
        } else if (userRole === 'teacher') {
            updateResult = await Teacher.findOneAndUpdate(
                { teacherId: userId },
                { imageUrl: cloudinaryUploadResult.secure_url },
                { new: true }
            );
        } else if (userRole === 'student') {
            updateResult = await Student.findOneAndUpdate(
                { studentId: userId },
                { imageUrl: cloudinaryUploadResult.secure_url },
                { new: true }
            );
        }

        if (updateResult) {
            logger.info(`${userRole} profile image updated for userId: ${userId}`);
        } else {
            logger.warn(`Failed to update image for ${userRole} with userId: ${userId}`);
        }

        return res.status(201).json({
            success: true,
            mediaId: newlyCreatedMedia._id,
            url: newlyCreatedMedia.url,
            message: "Image uploaded successfully"
        });

    } catch (e) {
        logger.error('Error while uploading media', e);
        res.status(500).json({
            success: false,
            message: "Error creating media",
        });
    }
};

const DeleteMedia = async (req, res) => {
    try {
        const { userId, userRole } = req.user;
        const media = await ImageMedia.findOne({ userId });
        if (!media) {
            return res.status(404).json({
                success: false,
                message: "No image found for this user."
            });
        }

        await deleteMediaFromCloudinary(media.publicId);

        await ImageMedia.deleteOne({ _id: media._id });

        let updateResult = null;
        if (userRole === 'admin') {
            updateResult = await Admin.findOneAndUpdate(
                { adminId: userId },
                { $unset: { imageUrl: "" } },
                { new: true }
            );
        } else if (userRole === 'teacher') {
            updateResult = await Teacher.findOneAndUpdate(
                { teacherId: userId },
                { $unset: { imageUrl: "" } },
                { new: true }
            );
        } else if (userRole === 'student') {
            updateResult = await Student.findOneAndUpdate(
                { studentId: userId },
                { $unset: { imageUrl: "" } },
                { new: true }
            );
        }

        if (updateResult) {
            logger.info(`${userRole} profile image deleted for userId: ${userId}`);
        } else {
            logger.warn(`Failed to update image for ${userRole} with userId: ${userId}`);
        }

        return res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        });

    } catch (e) {
        logger.error('Error while deleting image', e);
        res.status(500).json({
            success: false,
            message: "Error while deleting image",
        });
    }
}



module.exports = { uploadMedia, DeleteMedia };
