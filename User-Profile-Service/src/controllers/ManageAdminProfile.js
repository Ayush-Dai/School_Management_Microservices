const logger = require('../utils/logger');
const Admin = require('../models/AdminModel');

const UpdateAdminProfile = async (req, res) => {
    try {
        const { phone, permissions } = req.body;

        const userId = req.user?.userId;
        console.log(userId);
        if (!userId) {
            logger.warn(`Unauthorized update attempt`);
            return res.status(401).json({
                message: "Unauthorized. please login",
                success: false
            })
        }

        const updatedAdmin = await Admin.findOneAndUpdate(
            { adminId: userId },
            { phone, permissions },
            { new: true, runValidators: true }
        );

        if (!updatedAdmin) {
            logger.warn(`No Admin found with ID: ${userId}`);
            return res.status(404).json({
                message: "Admin not found",
                success: false
            });
        }

        logger.info(`Admin profile updated for ID: ${userId}`);
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            Admin: updatedAdmin
        });




    } catch (error) {
        logger.error('Error Updating Admin', error)
        res.status(500).json({
            success: false,
            message: 'Error Updating Admin'
        })
    }
}

module.exports = { UpdateAdminProfile }