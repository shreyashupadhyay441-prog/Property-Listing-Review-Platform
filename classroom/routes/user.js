const express = require("express");
const router = express.Router();

// Index route
router.get("/", (req, res) => {
    res.send("welcome to users index route");
});

// Show user route
router.get("/:id", (req, res) => {
    res.send("welcome to show route");
});

// Post user
router.post("/", (req, res) => {
    res.send("welcome to post route");
});

// Delete user
router.delete("/:id", (req, res) => {
    res.send("welcome to delete route");
});

module.exports = router;