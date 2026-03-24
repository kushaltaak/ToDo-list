const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const TodoModel = require('./Models/Todo')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/ToDo_List')

app.get('/get',(req , res)=>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err))

})


app.post('/add',( req,res)=>{
     const task = req.body.task;
     TodoModel.create({
        task:task
     }).then(result => res.json(result))
     .catch(err => res.json(err))
})


app.put('/update/:id', (req, res) => {
  const id = req.params.id;

  TodoModel.findById(id)
    .then(todo => {
      TodoModel.findByIdAndUpdate(id, { done: !todo.done })
        .then(result => res.json(result))
        .catch(err => res.status(500).json(err))
    })
    .catch(err => res.status(500).json(err))
})

app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;

  TodoModel.findByIdAndDelete({_id: id})
    .then(result => res.json(result))
    .catch(err => res.status(500).json(err));
});

app.listen(3001,()=>{
    console.log("Server is Ruining....")
}
)
