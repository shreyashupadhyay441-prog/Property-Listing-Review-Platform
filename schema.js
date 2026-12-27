const Joi = require('joi');

const listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        image: Joi.object({
            url: Joi.string().uri({ scheme: ["http", "https"] }).allow(""),
        }),
    }).required(),
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required(),
});

// ✅ export both
module.exports = { listingSchema, reviewSchema };

//basically whenr we handle sever side validaiton error then we have to do 3 step
//1. create joi schema like abouve 

// const reviewSchema = Joi.object({
//     review : Joi.object({
//         rating: Joi.number().required().min(1).max(5),
//          comment: Joi.string().required(),
//     }).required(),
// })

// module.exports = reviewSchema;

//when want ot make serveer side validation ==then do 3 things
//1 : make joi schema for _________
//2 : make seperate function like validationerror && validatereview
//3 : place in the function as a middleware 