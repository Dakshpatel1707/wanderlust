const mongoose = require ("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title :{ 
      type: String,
      required: true
    },
    description : String,
    image :{ 
        filename: String,
        url:{
        type:String,
        default:"https://images.unsplash.com/photo-1773074846090-0cbb043f853a?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        } 
    },
    price : Number,
    location : String,
    country : String,
    reviews: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review"
        },
    ],
    owner : {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    geometry: {
      type: {
      type: String,
      default: "Point"
      },
     coordinates: [Number]
    }
});

listingSchema.post("findOneAndDelete",async (listing) => {
 if(listing){
   await Review.deleteMany({_id: { $in: listing.reviews} });
 }
});


const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;