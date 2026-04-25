const { Schema, model } = require("mongoose");

const objSchema = Schema({
    filename:{
        type: String
    }
  
);

module.exports = model('audio', objSchema);
