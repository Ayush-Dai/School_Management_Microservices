const logger = require('../utils/logger');
const jwt = require('jsonwebtoken');

const validateToken = (req, res, next) => {
    const CookieToken = req.cookies?.jwtPrac;
    console.log(CookieToken);
    if (!CookieToken) {
        logger.warn('Access attempt without valid token')
        return res.status(401).json({
            message: "Authentication required",
            success: false
        })
    }

    jwt.verify(CookieToken, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            logger.warn(`Invalid tokne`)
            return res.status(429).json({
                message: 'Invalid token',
                success: false
            })
        }
        req.user = user
        next();
    })

};
module.exports = { validateToken }