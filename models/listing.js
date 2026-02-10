const { ref } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

// Listing schema
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
    default: 0,
  },
  location: String,
  country: String,

  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],

  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  //     geometry: {
  //     type: {
  //       type: String, // Don't do `{ location: { type: String } }`
  //       enum: ['Point'], // 'location.type' must be 'Point'
  //       required: true
  //     },
  //     coordinates: {
  //       type: [Number],
  //       required: true
  //     }
  //   },

  category: {
    type: String,
    enum: [
      "Trending",
      "Rooms",
      "Mountain",
      "Villas",
      "Arctic",
      "Pool",
      "Beach",
      "Cabin",
      "Lake",
      "Nature",
      "City",
      "Luxury",
      "Family",
      "Pet Friendly",
    ],
    required: true,
    default: "Trending",
  },
});


listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
