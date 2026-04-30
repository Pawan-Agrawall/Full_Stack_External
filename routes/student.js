const express = require('express');
const router = express.Router();
const Student = require('../model/student');
const method_over = require('method-override');
router.use(method_over('_method'));
router.use(express.urlencoded({extended:true}));

router.get('/',(req,res)=>{
    res.render('home');
})

router.get('/api/student',async(req,res)=>{
    const data = await Student.find({});
    res.render('student',{data});
})

router.get('/api/add_new',(req,res)=>{
    res.render('new.ejs');
})

router.post('/api/add_new',async(req,res)=>{
    const {name,rollno,branch,marks} = req.body;
    await Student.create({name,rollno,branch,marks});
    res.redirect('/api/student');
})

router.get('/api/student/:id',async(req,res)=>{
    const data = await Student.findById(req.params.id);
    res.render('show',{data});
})

router.get('/api/student/:id/edit',async(req,res)=>{
    const data = await Student.findById(req.params.id);
    res.render('update',{data});
})

router.put('/api/student/:id',async(req,res)=>{
    await Student.findByIdAndUpdate(req.params.id,req.body);
    res.redirect('/api/student');
})

router.delete('/api/student/:id',async(req,res)=>{
    await Student.findByIdAndDelete(req.params.id,req.body);
    res.redirect('/api/student');
})

module.exports = router;
