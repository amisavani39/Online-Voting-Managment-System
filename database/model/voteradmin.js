const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const VOTERADMIN_Schema = new Schema({
  image: {
    type: String,
    required: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  gender: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  ecategory: {
    type: String,
    required: true,
    trim: true,
  },
  year: {
    type: String,
    required: true,
    trim: true,
  },
});

const VOTERADMIN = mongoose.model("voteradmin", VOTERADMIN_Schema);
module.exports = VOTERADMIN; 