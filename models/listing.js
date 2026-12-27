const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title : {
        type : String,
        required : true,
        },
     description : String,
    image: {
        filename: String,
        url: String,
    },
    price : Number,
    location : String,
    country : String,
    reviews : [{//ont to millions approach 1 post ke pass millions of reviews ho sakthe h ==so we are storing id 
        type : Schema.Types.ObjectId,
        ref : "Review",
    }],
    //this we assign the owner to every listings -- because authorization happen with these
    owner : {
        type : Schema.Types.ObjectId,
        ref : "User",
    }
    
})

// remove a listing's reviews when the listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing?.reviews?.length) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;