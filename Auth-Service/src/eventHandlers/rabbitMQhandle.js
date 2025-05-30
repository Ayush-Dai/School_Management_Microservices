const User = require('../models/AuthModel');
const logger = require('../utils/logger');

const handleConsumedUser = async (data) => {
    const { studentId } = data;
    console.log(studentId);
    try {
        const userById = await User.findByIdAndDelete(studentId);
        if (!userById) {
            logger.warn(`User doesn't exist`);
        }
        logger.info('User Deleted successfully');
        return;
    } catch (error) {
        logger.error(error, 'Error occured while User deletion');
    }
}

module.exports = { handleConsumedUser };