

// const router = express.Router({mergeParams : true});
//we have to user merge params here because if we will not add then it provide the errro in delet
//ing and add review



const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");

const ExpressError = require("../utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn ,isReviewAuthor} = require("../middleware.js");

//review Schema --servier side validation==this is also a middleware
const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }

    next();
};

const reviewController = require("../controller/review.js");


//Reviews
//post review route
router.post("/" ,
    //isLoggedIn is for if anyone make req through api then logged in hona chaiye same author se
    isLoggedIn,  validateReview,  wrapAsync(reviewController.createReview)
);

//delete review route
router.delete("/:reviewId", 
    isLoggedIn, 
    isReviewAuthor,
wrapAsync(reviewController.destroyRoute)
);
module.exports = router;
