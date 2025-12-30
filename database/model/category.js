const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const CATEGORY_Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
});

const CATEGORY = mongoose.model("category", CATEGORY_Schema);
module.exports = CATEGORY;
