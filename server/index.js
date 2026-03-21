import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import userModel from './models/Users.js'

const app = express()
const PORT = 3000;

app.use(cors())
app.use(express.json())  

mongoose.connect("mongodb://127.0.0.1:27017/cruddatabase")
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err)) 

app.get('/', (req,res)=>{
    userModel.find({})
    .then(users =>res.json(users))
    .catch(err => res.json(err))
})

app.post("/create",(req,res)=>{
    userModel.create(req.body)
    .then(users => res.json(users)) 
    .catch(err => res.json(err))
}) 

app.get('/getUser/:id',(req, res)=>{
    const id = req.params.id;
    userModel.findById({_id:id})
    .then(users => res.json(users)) 
    .catch(err => res.json(err))
})
app.post('/update/:id',(req, res)=>{
    const id = req.params.id;
    userModel.findByIdAndUpdate({_id:id}, {
        name:req.body.name, 
        email: req.body.email, 
        age: req.body.age
    })
    .then(users => res.json(users)) 
    .catch(err => res.json(err))
})

 app.delete('/delete/:id',(req, res)=>{
    const id = req.params.id;
    userModel.findByIdAndDelete({_id : id})
    .then(result => res.json(result)) 
    .catch(err => res.json(err))
    
 })
app.listen(PORT,()=>{
    console.log(`App is listening on port no ${PORT}`)
})