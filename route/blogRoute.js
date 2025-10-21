const express = require('express');
const blogsSchema = require('../schema/blog');
const { upload,uploadBufferToCloudinary } = require('../config/cloudinary');
const { authMiddleWare } = require('../middleware/middleware.js');
// const { authMiddleWare } = require('../middleware/middleware');
const blogs_router = express.Router();
// Slugify function
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
blogs_router.post(
  "/",
  upload.fields([
    { name: "small_image", maxCount: 1 },
    { name: "large_image", maxCount: 1 },
    { name: "banner", maxCount: 1 }   // ✅ new banner field
  ]),authMiddleWare,
  async (req, res) => {
    try {
      // console.log(req.files,"++++++++++++++++++-+-+-+-+-+-+-+-+-+-+-+-+-+");
      const smallImageUrl = req.files["small_image"]
        ? await uploadBufferToCloudinary(req.files["small_image"][0].buffer, "blogs/small")
        : null;

      const largeImageUrl = req.files["large_image"]
        ? await uploadBufferToCloudinary(req.files["large_image"][0].buffer, "blogs/large")
        : null;

      const bannerUrl = req.files["banner"]
        ? await uploadBufferToCloudinary(req.files["banner"][0].buffer, "blogs/banner")
        : null;

      const newBlog = new blogsSchema({
        blog_title: req.body.blog_title,
        blog_title_url:req.body.blog_title,
        blog_content: req.body.blog_content,
        blogSeoDetails: req.body.blogSeoDetails,
        small_image: smallImageUrl,
        large_image: largeImageUrl,
        banner: bannerUrl   
      });
      // console.log(newBlog,"=================++++++++++++++");  
      await newBlog.save();
        
      res.json(newBlog);
    } catch (error) {
      console.error(error);
      res.status(500).send("Something went wrong!");
    }
  }
);

blogs_router.put(
  "/:id",
  upload.fields([
    { name: "small_image", maxCount: 1 },
    { name: "large_image", maxCount: 1 },
    { name: "banner", maxCount: 1 }
  ]),
  authMiddleWare,
  async (req, res) => {
    try {
      const blogId = req.params.id;

      // Fetch the existing blog first
      const existingBlog = await blogsSchema.findById(blogId);
      if (!existingBlog) return res.status(404).json({ message: "Blog not found" });

      // Upload new files if present, otherwise keep old ones
      const smallImageUrl = req.files["small_image"]
        ? await uploadBufferToCloudinary(req.files["small_image"][0].buffer, "blogs/small")
        : existingBlog.small_image;

      const largeImageUrl = req.files["large_image"]
        ? await uploadBufferToCloudinary(req.files["large_image"][0].buffer, "blogs/large")
        : existingBlog.large_image;

      const bannerUrl = req.files["banner"]
        ? await uploadBufferToCloudinary(req.files["banner"][0].buffer, "blogs/banner")
        : existingBlog.banner;

      // Preserve blogSeoDetails if not provided or empty
      const blogSeoDetailsToUpdate = (req.body.blogSeoDetails && Object.keys(req.body.blogSeoDetails).length > 0)
        ? req.body.blogSeoDetails
        : existingBlog.blogSeoDetails;

      // Update document
      const updatedBlog = await blogsSchema.findByIdAndUpdate(
        blogId,
        {
          blog_title: req.body.blog_title || existingBlog.blog_title,
          blog_title_url: req.body.blog_title_url || existingBlog.blog_title_url,
          blog_content: req.body.blog_content || existingBlog.blog_content,
          blogSeoDetails: blogSeoDetailsToUpdate,
          small_image: smallImageUrl,
          large_image: largeImageUrl,
          banner: bannerUrl
        },
        { new: true } // Return updated document
      );

      res.json(updatedBlog);
    } catch (error) {
      console.error("Error updating blog:", error);
      res.status(500).send("Something went wrong!");
    }
  }
);


blogs_router.get("/", async (req, res) => {
  try {
    const data = await blogsSchema
      .find()
      .populate("blogSeoDetails");  // <--- populate here

    res.send(data);
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});

blogs_router.get("/getBlogById/:url", async (req, res) => {
  const { url } = req.params;

  try {
    console.log("Fetching blog by URL:", url);
    const blog = await blogsSchema
    .findOne({ blog_title_url: url })
    .populate("blogSeoDetails");
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json(blog);
  } catch (error) {
    console.error("Error fetching blog by URL:", error);
    res.status(500).json({ message: "Server Error" });
  }
});



blogs_router.post('/createBlog',authMiddleWare, async (req, res) => {
  try {
    const data= new blogsSchema(req.body);
    await data.save();
    res.status(201).json({ message: 'blogs added successfully', data });
  } catch (error) {
    console.error(error);
    res.status(500).send('Something went wrong!');
  }
});

blogs_router.delete('/deleteBlog/:id',authMiddleWare, async (req, res) => {
  try {
    console.log(req.params,"+++++++++++++++++++++++++++++++++++++++++++++");
    const  id  = req.params.id;
    const deleteBlogs = await blogsSchema.findByIdAndDelete(id);
    if (!deleteBlogs) {
      return res.status(404).json({ message: 'Description not found' });
    }
    
    res.json({ message: ' Deleted successfully', data: deleteBlogs });
  } catch (error) {
    console.error(error);
    res.status(500).send('Something went wrong!');
  }
});

module.exports = blogs_router;
