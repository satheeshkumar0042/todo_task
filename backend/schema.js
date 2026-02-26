const mongoose = require("mongoose")

//user_schema
const User = mongoose.model("User",new mongoose.Schema({
        username:String,
        email:String
    })
)

//category schema

const Category =mongoose.model("Category",new mongoose.Schema({
    name:String
})
)

//task schema

const Task = mongoose.model("Task",new mongoose.Schema({
    title:String,
    is_completed:{
        type:Boolean,
        default:false
    },
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    category_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category"
    }
}))

module.exports={
    User,
    Category,
    Task
};