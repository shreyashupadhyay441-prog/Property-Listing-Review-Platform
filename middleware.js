//this is basically used--to check wheather the use is logged in or not --
//if not then user cannot hte access where isLoggedIn used as a middleware 

const { isValidObjectId } = require("mongoose");
const wrapAsync = require("./utils/wrapAsync.js");
const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema } = require("./schema");

module.exports.isLoggedIn = (req,res,next) =>{
    console.log(req.user);
    console.log(req.path , ".." , "req.originalUrl")

   
    if(!req.isAuthenticated()){
        //
         req.session.redirectUrl = req.method === "GET"
             ? req.originalUrl
             : (req.originalUrl.match(/^\/listings\/[a-f0-9]{24}/i)?.[0] || "/listings");
            req.flash("error" , "you must be logged in to create listing");
           return res.redirect("/login");
             
        }
        next();
}

//originalUrl == jspe click karte hi login bataya usi route pe direct redirect

//after doing login then curr originalUrl store in req.session.redirectUrl==but after login 
//passport delte redirectUrl==for that we have to save in locals variable ==then run this


module.exports.saveRedirect = (req,res,next) =>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
        
    }
    next();
}

//kya vo user owner h then he can edit something
//this we are creating to check owner for update 
//
module.exports.isOwned = wrapAsync(async (req, res, next) => {
    const { id } = req.params;
    const listing = isValidObjectId(id) && await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you are trying to access does not exist!!");
        return res.redirect("/listings");
    }
    if (!listing.owner?.equals(req.user._id)) {
        req.flash("error", "You are not the owner!!");
        return res.redirect(`/listings/${id}`);
    }
    next();
});


module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }

    next();
};

//Authorization on review ==on authorizes author can delete anything --
//if check wherether the same user is delete something or do any other things
module.exports.isReviewAuthor = wrapAsync(async (req, res, next) => {
    const { id, reviewId } = req.params;
    const review = isValidObjectId(reviewId) && await Review.findById(reviewId);
    if (!review) {
        req.flash("error", "Review not found!!");
        return res.redirect(`/listings/${id}`);
    }
    if (!review.author?.equals(req.user._id)) {
        req.flash("error", "You are not the author!!");
        return res.redirect(`/listings/${id}`);
    }
    next();
});
