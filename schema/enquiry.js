const { default: mongoose } = require("mongoose");

const enquiry = mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    phone:{
        type:String
    },
    message:{
        type:String
    },
    
    
},{
    timestamps: true
}
)

const enquiries = mongoose.model("enquiry",enquiry)
module.exports = enquiries