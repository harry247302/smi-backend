const express = require("express");
const blogsSchema = require("../schema/blog");
const seoManager = require("../schema/SeoManager");
const { authMiddleWare } = require("../middleware/middleware.js");
const { ideahub } = require("googleapis/build/src/apis/ideahub/index.js");
const service = require("../schema/service.js");
const SeoRouter = express.Router();


SeoRouter.post("/CreateSeoFormBlog", authMiddleWare, async (req, res) => {
  try {
    // 1. Find the blog
    console.log(req.body);
    
    const blog = await blogsSchema.findById(req.body.blog_id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 2. Create SEO doc
    const seoDetails = new seoManager(req.body);
    const seoData = await seoDetails.save();

    // 3. Link SEO to blog
    blog.blogSeoDetails = seoData._id;
    const updatedBlog = await blog.save();

    // 4. Respond
    res.status(200).json({
      message: "SEO linked to blog successfully ✅",
      blog: updatedBlog,
      seo: seoData
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
});

SeoRouter.post("/CreateSeoFormService", authMiddleWare, async (req, res) => {
  try {
    // 1. Find the blog
    console.log(req.body);
    
    const services = await service.findById(req.body.service_id);
    if (!services) {
      return res.status(404).json({ message: "Service not found" });
    }

    // 2. Create SEO doc
    const seoDetails = new seoManager(req.body);
    const seoData = await seoDetails.save();

    services.serviceSeoDetails = seoData._id;
    const updatedBlog = await services.save();


    res.status(200).json({
      message: "SEO linked to service successfully ✅",
      blog: updatedBlog,
      seo: seoData
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
});


SeoRouter.delete("/delete/:id", async (req, res) => {
  const  id  = req.params.id;


  try {
    const seo = await seoManager.findByIdAndDelete(id);

    if (!seo) {
      return res.status(404).json({ message: "SEO details not found" });
    }

    res.status(200).json({ message: "SEO deleted successfully", data: seo });
  } catch (error) {
    console.error("Error deleting SEO by ID:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


module.exports = SeoRouter;
