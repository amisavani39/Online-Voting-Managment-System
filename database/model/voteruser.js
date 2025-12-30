const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const AutoIncrement = require("mongoose-sequence")(mongoose);

const VOTERUSER_Schema = new Schema({
  image: {
    type: String,
    required: true,
    trim: true,
  },
  voterid:{
    type: Number,
    trim: true,
    unique:true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  ano: {
    type: String, 
    required: true,
    trim: true,
    unique: true, 
  },
  gender: {
    type: String,
    required: true,
    trim: true,
  },
  cname: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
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

VOTERUSER_Schema.plugin(AutoIncrement, { inc_field: "voterid" })

const VOTERUSER = mongoose.model("voteruser", VOTERUSER_Schema);
module.exports = VOTERUSER;
