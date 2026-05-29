const mongoose = require("mongoose");

const postschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  department: {
    type: String,
    required: true,
  },

  salary: {
    type: Number,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  city: {
    type: String,
  },
});

const postmodel = mongoose.model("post", postschema);
module.exports = postmodel;
