const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const Listing = require("../models/listing");
const { listingSchema } = require("../schema");

const {isLoggedIn , isOwned , validateListing} = require("../middleware.js");

const listingcontroller = require("../controller/listing.js")





router
    .route("/")




 
router.get(
    "/",
   
    wrapAsync(listingcontroller.index)
);

 
router.get(
    "/new",
    wrapAsync(listingcontroller.renderNewForm)
);


router.get(
    "/:id",
    
    wrapAsync(listingcontroller.showListing)
);


router.post(
    "/",
    isLoggedIn,
  
    validateListing,
    wrapAsync(listingcontroller.createListing)
);


router.get(
    "/:id/edit",
    isLoggedIn,
    isOwned,
    wrapAsync(listingcontroller.renderEditForm)
);


router.put(
    "/:id",
    isLoggedIn,
    isOwned,
    validateListing,
    wrapAsync(listingcontroller.updateListing)
);


router.delete(
    "/:id",
    isLoggedIn,
    isOwned,
    wrapAsync(listingcontroller.destroyListing)
);

module.exports = router;