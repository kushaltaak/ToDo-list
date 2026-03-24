const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
    task:String,
    done:{
        type : Boolean,
        default: false

    }
})

const TodoModel = mongoose.model("ToDo_List",TodoSchema)
module.exports = TodoModel