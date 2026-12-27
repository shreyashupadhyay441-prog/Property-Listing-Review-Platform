// One-time repair for listings whose image was saved as plain text by the old edit form.
// Run once: node init/fixImages.js
const mongoose = require("mongoose");

async function run() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
  const listings = mongoose.connection.collection("listings");
  const broken = await listings.find({ image: { $type: "string" } }).toArray();
  let fixed = 0;
  for (const listing of broken) {
    // handles both a plain link and the "{ filename: ..., url: '...' }" text
    const url = listing.image.match(/https?:\/\/[^\s'"]+/)?.[0];
    const update = url ? { $set: { image: { url } } } : { $unset: { image: "" } };
    await listings.updateOne({ _id: listing._id }, update);
    if (url) fixed++;
  }
  console.log(`checked ${broken.length} broken listings, recovered ${fixed} image links`);
}

run()
  .catch((err) => console.log(err))
  .finally(() => mongoose.disconnect());
