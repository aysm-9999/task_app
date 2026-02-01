const mongoose=require("mongoose")
const taskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    description:String,
    status:{
        type:String,
        enum:["Pending","Completed"],
        default:"Pending"
    }
},{timestamps:true})
module.export=mongoose.model("task",taskSchema)