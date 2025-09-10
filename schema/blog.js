const { default: mongoose } = require("mongoose");

const blogs = mongoose.Schema({
    blog_title:{
        type:String
    },
    blog_title_url:{
        type:String
    },
    small_image:{
        type:String
    },
    large_image:{
        type:String
    },
    blog_content:{
        type:String
    },
    banner:{
        type:String
    },
    blogSeoDetails:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"blogSeoDetails"
    }
    
})

const blogsSchema = mongoose.model("blogs",blogs)
module.exports = blogsSchema