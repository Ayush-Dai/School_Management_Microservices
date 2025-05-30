const logger = require('../utils/logger');
const teacherMiddleware = async (req, res, next) => {
    try {
        const user = req.user.userId;

        if (!user) {
            logger.warn('Access denied: No user in request');
            return res.status(401).json({
                success: false,
                message: 'Unauthorized. Please log in.'
            });
        }

        if (req.user.userRole !== 'teacher') {
            logger.warn(`Access denied: User with role "${req.user.userId}" tried to access admin route`);
            return res.status(403).json({
                success: false,
                message: 'Forbidden. Teacher only.'
            });
        }

        next();
    } catch (error) {
        logger.error('Error in teacherMiddleware:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }
};

module.exports = {teacherMiddleware};
