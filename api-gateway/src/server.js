require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { rateLimitOpt } = require('./utils/rate-limiter');
const helmet = require('helmet');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');
const { AuthProxy, UserProfileProxy,ClassProxy } = require('./config/proxyConfiguration');

const app = express();
const PORT = process.env.PORT || 3000;

//middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use(rateLimitOpt);

app.use((req, res, next) => {
    logger.info(`Received ${req.method} request to ${req.url}`);
    logger.info(`Request body, ${req.body}`);
    next();
});



//proxies for services
app.use('/v1/auth', AuthProxy);
app.use('/v1/profile', UserProfileProxy);
app.use('/v1/class', ClassProxy);



//server start
app.listen(PORT, () => {
    logger.info(`Api gateway is running on port ${PORT}`);
    logger.info(`Auth service is running on port ${process.env.AUTH_SERVICE_URL}`);
    logger.info(`user profile service is running on port ${process.env.USER_PROFILE_SERVICE_URL}`);
    logger.info(`class service is running on port ${process.env.CLASS_SERVICE_URL}`);
    logger.info(`Redis Url  is running on port ${process.env.REDIS_URL}`);

})

