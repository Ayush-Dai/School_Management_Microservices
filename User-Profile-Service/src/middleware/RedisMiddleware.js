const Redis = require('ioredis');
const logger = require('../utils/logger');


const redisClient = new Redis(process.env.REDIS_URL, {
    retryStrategy(times) {
        const delay = Math.min(times * 50, 2000);
        return delay;
    }
});



const setCache = async (key, ttl, value) => {
    await redisClient.setex(key, ttl, JSON.stringify(value));
};


const getCache = async (key) => {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
};

const deleteCache = async (key) => {
    await redisClient.del(key);
};

const invalidatePostCache = async () => {
    try {
        const keys = await redisClient.keys(`userProfile:*`);
        if (keys.length > 0) {
            await redisClient.del(keys);
            logger.info(`Invalidated ${keys.length} Redis cache keys`, keys);
        } else {
            logger.info('No Redis cache keys to invalidate');
        }
    } catch (error) {
        logger.error('Error invalidating Redis cache', error);
    }
};

module.exports = { setCache, getCache, deleteCache, invalidatePostCache };
