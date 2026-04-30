const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    name:{type:String,required:true,trim:true},
    rollno:{type:Number,required:true,trim:true},
    branch:{type:String,required:true},
    marks:{type:Number,required:true,min:0,max:100},
},{
    timestamps: true,
  },); 

const Student = new mongoose.model("Student",StudentSchema);
module.exports = Student;