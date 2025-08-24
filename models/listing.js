// here , we will create listing model and then export this to the schema. and we will use that schema in app.js.
const mongoose = require("mongoose");
const Schema = mongoose.Schema;


// Listing schema
const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        url: {
            type: String,
            default: "https://cdn.photographylife.com/wp-content/uploads/2014/06/Nikon-D810-Image-Sample-6.jpg",
            set: (v) => v === "" 
                ? "https://cdn.photographylife.com/wp-content/uploads/2014/06/Nikon-D810-Image-Sample-6.jpg" 
                : v 
        }
    },
    
    price: {
    type: Number,
    default: 0
    },

    location: String,
    country: String
});


const Listing = mongoose.model("Listing", listingSchema);   // creating a model
module.exports = Listing;   // exporting this model 