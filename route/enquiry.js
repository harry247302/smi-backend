const express = require('express');
const enquiries = require('../schema/enquiry');
const { authMiddleWare } = require('../middleware/middleware.js');

// const enquiries = require('../schema/enquiry');
const enquiryRouter = express.Router();


enquiryRouter.post ("/", authMiddleWare ,  async(req,res)=>{
    try {

        const data = new enquiries(req.body)
        await data.save()
        res.send({data,success:true})
    } catch (error) {
        console.log(error);
    }
})

enquiryRouter.get("/", authMiddleWare , async (req,res)=>{
     try {
    const enquiry = await enquiries.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (err) {
   console.log(err)
  }
})

enquiryRouter.delete("/",async(req,res)=>{
    try {
    const { ids } = req.body; // expects { "ids": ["id1", "id2", ...] }

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide an array of enquiry IDs to delete",
      });
    }

    const result = await enquiries.deleteMany({ _id: { $in: ids } });

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} enquiries deleted successfully`,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to delete enquiries",
      error: err.message,
    });
  }
})

module.exports = enquiryRouter;
