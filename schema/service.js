const { default: mongoose } = require("mongoose");

const services = mongoose.Schema({
    slug:{
        type:String
    },
    service_title:{
        type:String
    },
    small_image:{
        type:String
    },
    large_image:{
        type:String
    },
    service_content:{
        type:String
    },
    side_image:{
        type:String
    },
    serviceSeoDetails:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "seoManager", 
    }
    
})

const service = mongoose.model("service",services)
module.exports = service