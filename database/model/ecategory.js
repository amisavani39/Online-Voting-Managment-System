const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ECATEGORY_Schema = new Schema({
  ename: {
    type: String,
    required: true,
    trim: true,
  },
});

const ECATEGORY = mongoose.model("ecategory", ECATEGORY_Schema);
module.exports = ECATEGORY;
