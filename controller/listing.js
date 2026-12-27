
const { isValidObjectId } = require("mongoose");
const Listing = require("../models/listing")

module.exports.index = async (req, res) => {
        const allListings = await Listing.find({});
        res.render("./listing/index.ejs", {
            allListings,
        });
    };

    
//isLogged in and manual checking is same==!req.Authenticated

module.exports.renderNewForm = async (req, res) => {
        console.log(req.user);
        //req.user===store the info of user --email and username
        //it contain user related information


        //we cant create if we are not logged in --this check this 
        //weather the user is logged in or not===
        if(!req.isAuthenticated()){
            req.flash("error" , "you must be logged in to create listing");
           return res.redirect("/login");
             
        }
        res.render("./listing/new.ejs");
    }


module.exports.showListing = async (req, res) => {
        const { id } = req.params;

        const listing = isValidObjectId(id) && await Listing.findById(id).
        populate({path : "reviews" ,
            populate : {
                path : "author",
            },
        })
        .populate("owner");

        // if (!listing) {
        //     throw new ExpressError(404, "Listing not found");
        // }

        //aleret on flash
        if(!listing){
             req.flash("error" , "Listing you are trying to access does not exist!!")
             return res.redirect("/listings");
        }
        console.log(listing)
        res.render("./listing/show.ejs", {
            listing,
        });
    }

module.exports.createListing = async (req, res) => {
        const newListing = new Listing(req.body.listing);
        //this we saving 
        newListing.owner = req.user._id;
        await newListing.save();

        req.flash("success" , "New Listing Created!!");
        res.redirect("/listings");
    }

module.exports.renderEditForm = async (req, res) => {
        const { id } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            req.flash(
                "error",
                "Listing you are trying to access does not exist!!"
            );
            return res.redirect("/listings");
        }

        res.render("./listing/edit.ejs", {
            listing,
        });
    }

module.exports.updateListing = async (req, res) => {
        const { id } = req.params;

        //now we have to protect frm api request and hoppscotch
        //so we have to break == this is also checking owner
        let listing = await Listing.findById(id);
        if(!listing.owner.equals(res.locals.currUser._id)){
            req.flash("error" , "You do not have Permission to edit")
            return res.redirect(`/listings/${id}`);
        }

        // only change the image if a new link was entered
        const { image, ...changes } = req.body.listing;
        if (image?.url) changes["image.url"] = image.url;

        await Listing.findByIdAndUpdate(id, changes);
         req.flash("success" , "Listing Updatad!!")
        res.redirect(`/listings/${id}`);
    }

module.exports.destroyListing = async (req, res) => {
        const { id } = req.params;

        await Listing.findByIdAndDelete(id);
        req.flash("success" , "Listing Deleted!!")
        res.redirect("/listings");
    }