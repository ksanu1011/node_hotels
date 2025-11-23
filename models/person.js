const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number
  },
  work:{
    type: String,
    enum:['chef','waiter','manager','cleaner'],
    required:true
  },
  mobile:{
    type:String,
    unique:true,
    required:true
  },
  email:{
    type:String,
    unique:true,
    required:true
  },
  address:{
    type:String
  },
  salary:{
    type:Number,
    required:true
  }
});


//create person model
const Person = mongoose.model('Person', personSchema);

module.exports = Person;