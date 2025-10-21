const express = require("express");
const service = require("../schema/service");
const serviceRouter = express.Router();
const { upload, uploadBufferToCloudinary } = require('../config/cloudinary');
const { authMiddleWare } = require("../middleware/middleware");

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
// ================== CREATE API ==================
serviceRouter.post(
  "/create",
  upload.fields([
    { name: "small_image", maxCount: 1 },
    { name: "large_image", maxCount: 1 },
    { name: "side_image", maxCount: 1 }
  ]),

  async (req, res) => {
    try {
      const smallImageUrl = req.files["small_image"]
        ? await uploadBufferToCloudinary(req.files["small_image"][0].buffer, "services/small")
        : null;

      const largeImageUrl = req.files["large_image"]
        ? await uploadBufferToCloudinary(req.files["large_image"][0].buffer, "services/large")
        : null;

      const sideImageUrl = req.files["side_image"]
        ? await uploadBufferToCloudinary(req.files["side_image"][0].buffer, "services/side")
        : null;
      console.log(req.body, "=================++++++++++++++");
      
      const newService = new service({
         slug: req.body.service_title_url,
        service_title: req.body.service_title,
        service_content: req.body.service_content,
        small_image: smallImageUrl,
        large_image: largeImageUrl,
        side_image: sideImageUrl
      });

      await newService.save();
      res.status(201).json({ message: "Service created successfully", data: newService });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Something went wrong!", error: error.message });
    }
  }
);

serviceRouter.get("/get/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
console.log(slug,"+++++++++++++++++++++++");

    const serviceData = await service.findOne({ slug }).populate("serviceSeoDetails");
    console.log(serviceData,"+++++++++++++++++++++++");
    if (!serviceData) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({
      message: "Service fetched successfully",
      data: serviceData,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching service",
      error: error.message,
    });
  }
});

serviceRouter.put(
  "/update/:id",
  upload.fields([
    { name: "small_image", maxCount: 1 },
    { name: "large_image", maxCount: 1 },
    { name: "side_image", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const { id } = req.params;

      const existingService = await service.findById(id);
      if (!existingService) {
        return res.status(404).json({ message: "Service not found" });
      }

      // Handle optional image uploads
      const smallImageUrl = req.files["small_image"]
        ? await uploadBufferToCloudinary(req.files["small_image"][0].buffer, "services/small")
        : existingService.small_image;

      const largeImageUrl = req.files["large_image"]
        ? await uploadBufferToCloudinary(req.files["large_image"][0].buffer, "services/large")
        : existingService.large_image;

      const sideImageUrl = req.files["side_image"]
        ? await uploadBufferToCloudinary(req.files["side_image"][0].buffer, "services/side")
        : existingService.side_image;

      // Update fields
      existingService.service_title = req.body.service_title || existingService.service_title;
      existingService.slug = req.body.service_title
        ? slugify(req.body.service_title)
        : existingService.slug;
      existingService.service_content = req.body.service_content || existingService.service_content;
      existingService.small_image = smallImageUrl;
      existingService.large_image = largeImageUrl;
      existingService.side_image = sideImageUrl;

      // ✅ Preserve serviceSeoDetails
      existingService.serviceSeoDetails = existingService.serviceSeoDetails || null;

      // Save the updated service
      await existingService.save();

      res.status(200).json({
        message: "Service updated successfully",
        data: existingService
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Something went wrong!",
        error: error.message
      });
    }
  }
);
serviceRouter.delete("/deleteMany/:id", async (req, res) => {
  try {
    console.log(req, "===================");
    
    const deletedService = await service.findByIdAndDelete(req.params.id);
    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json({ message: "Service deleted successfully", data: deletedService });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});


serviceRouter.get("/", async (req, res) => {
  try {
    const data = await service
      .find()
      .populate("serviceSeoDetails");  // <--- populate here

    res.send(data);
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Server error" });
  }
});
module.exports = serviceRouter;
