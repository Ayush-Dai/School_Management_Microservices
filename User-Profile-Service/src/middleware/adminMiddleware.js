const logger = require('../utils/logger');
const Admin = require('../models/AdminModel');
const adminMiddleware = async (req, res, next) => {
    try {
        const user = req.user.userId;
      console.log(user );
      console.log(req.user.userRole );
        const AdminValidator = await Admin.findOne({adminId : user});
        console.log(AdminValidator)
        if (!AdminValidator) {
            logger.warn('Access denied: No user in request');
            return res.status(401).json({
                success: false,
                message: 'Unauthorized. Please log in.'
            });
        }
 
        console.log(user );

        if (AdminValidator.role !== 'admin' && req.user.userRole !== 'admin') {
            logger.warn(`Access denied: User with role "${user.role}" tried to access admin route`);
            return res.status(403).json({
                success: false,
                message: 'Forbidden. Admins only.'
            });
        }

        next();
    } catch (error) {
        logger.error('Error in adminMiddleware:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
};

module.exports = adminMiddleware;
