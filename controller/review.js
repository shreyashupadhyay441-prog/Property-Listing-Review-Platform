
const { isValidObjectId } = require("mongoose");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");


module.exports.createReview = async(req,res)=>{

    // console.log(req.params.id);
    const { id } = req.params;
    let listing = isValidObjectId(id) && await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you are trying to access does not exist!!");
        return res.redirect("/listings");
    }
    let newReview = new Review(req.body.review);

    newReview.author = req.user._id;//when we are creating new author then we have to assign authot 
    //and hte author will be the current userthen save and push -below
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
     req.flash("success" , "Review Added!!")
    // console.log("new review saved");
    // res.send("new review saved");
    res.redirect(`/listings/${listing._id}`);
}


module.exports.destroyRoute = async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
        $pull: { reviews: reviewId }
    });//this is how we delete review from listing array 

    await Review.findByIdAndDelete(reviewId);//here we deleting review 
     req.flash("success" , "Review Deleted!!")
    res.redirect(`/listings/${id}`);
}