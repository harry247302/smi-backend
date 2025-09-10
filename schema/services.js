const { default: mongoose } = require("mongoose");

const blogs = mongoose.Schema({
    service_title:{
        type:String
    },
    service_title_url:{
        type:String
    },
    small_image:{
        type:String
    },
    large_image:{
        type:String
    },
    side_image:{
        type:String
    },
    service_content:{
        type:String
    },
    serviceSeoDetails:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"serviceSeoManager"
    }
})

const blogsSchema = mongoose.model("blogs",blogs)
module.exports = blogsSchema