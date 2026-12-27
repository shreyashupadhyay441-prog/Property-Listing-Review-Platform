
const express = require("express");
const router = express.Router();


// Index post
router.get("/", (req, res) => {
    res.send("welcome to index post route");
});

// Show post route
router.get("/:id", (req, res) => {
    res.send("welcome to show post route");
});

// Post
router.post("/", (req, res) => {
    res.send("welcome to post post route");
});

// Delete post
router.delete("/:id", (req, res) => {
    res.send("welcome to delete post route");
});

module.exports = router;