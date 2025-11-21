const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({

    comment: String,
    rating: {
        type: Number,
        min:1,
        max:5
    },
    
});
const Review = new mongoose.model("Review",reviewSchema);
module.exports = Review