const cloudinary = require('cloudinary').v2;
const logger = require('./logger');

cloudinary.config({
    cloud_name: process.env.cloud_name,
    api_key: process.env.api_key,
    api_secret: process.env.api_secret
});

const uploadToCloudinary = async (file) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                resource_type: "image"
            }, (error, result) => {
                if (error) {
                    logger.error('Error while uploadin media to cloudinary', error);
                    reject(error)
                } else {
                    resolve(result);
                }
            }
        )
        uploadStream.end(file.buffer);
    })
}


const deleteMediaFromCloudinary = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        logger.info('Image deleted successfully from the cloud storage', publicId);
        return result;

    } catch (error) {
        logger.error("Error deleting Image from the cloudinary", error);
        throw error;
    }
}

module.exports = {
    uploadToCloudinary,
    deleteMediaFromCloudinary
}