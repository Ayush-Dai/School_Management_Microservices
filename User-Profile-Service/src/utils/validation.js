const Joi = require('joi');
const validationConsumedUser = (data) => {
    const schema = Joi.object({
        userId:Joi.string().required(),
        userName: Joi.string().min(3).max(50).required(),
        userEmail: Joi.string().email().required(),
        userRole: Joi.string().required(),        
    })
    return schema.validate(data)
}

module.exports = { validationConsumedUser }
