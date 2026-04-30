const express = require('express');
const mongoose = require('mongoose');
const { timeStamp } = require('node:console');
const app = express();
app.set('view engine','ejs');
mongoose.connect("mongodb://localhost:27017/Student_hons").then(()=>{console.log(
"DB connected")});

const studentroutes = require('./routes/student');

app.use(studentroutes);
app.listen(5000);