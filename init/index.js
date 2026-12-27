const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  const owner = await User.findOne();
  if (!owner) {
    console.log("No users found. Sign up in the app first, then run this again.");
    return;
  }

  // note: this removes all existing listings
  await Listing.deleteMany({});

  await Listing.insertMany(
    initData.data.map((obj) => ({ ...obj, owner: owner._id }))
  );
  console.log("data was initialized, owner:", owner.username);
};

main()
  .then(initDB)
  .catch((err) => console.log(err))
  .finally(() => mongoose.disconnect());
