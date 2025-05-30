const proxy = require('express-http-proxy');
const logger = require('../utils/logger');

const proxyOptions = {
    proxyReqPathResolver: (req) => {
        return req.originalUrl.replace(/^\/v1/, "/api");
    },
    proxyErrorHandler: (err, res, next) => {
        logger.error(`Proxy error: ${err.message}`);
        res.status(500).json({
            message: `Internal server error`,
            error: err.message
        })
    }
}

//Auth service proxy management
const AuthProxy = proxy(process.env.AUTH_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, scrReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Response received from auth service : ${proxyRes.statusCode}`);
        return proxyResData
    }
})

//User Profile Service proxy management
const UserProfileProxy = proxy(process.env.USER_PROFILE_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, scrReq) => {
        if (!scrReq.headers['content-type']?.startsWith('multipart/form-data')) {
            proxyReqOpts.headers['Content-Type'] = 'application/json';
        }
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Response receved from user-profile service : ${proxyRes.statusCode}`);
        return proxyResData
    }
});

//Class Service proxy management
const ClassProxy = proxy(process.env.CLASS_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, scrReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userReq, userRes) => {
        logger.info(`Response receved from user-profile service : ${proxyRes.statusCode}`);
        return proxyResData
    }
})

module.exports = { AuthProxy, UserProfileProxy, ClassProxy }