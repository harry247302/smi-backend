const express = require("express");
const service = require("../schema/service");
const serviceRouter = express.Router();
const { upload, uploadBufferToCloudinary } = require('../config/cloudinary');
const { authMiddleWare } = require("../middleware/middleware");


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

      const newService = new service({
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


serviceRouter.get("/get/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const toTitleCase = (str) => {
      return str
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    };
    const titile = toTitleCase(id)
    const serviceData = await service.find({ service_title: titile}).populate('serviceSeoDetails');
    console.log(serviceData);

    if (!serviceData) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Service fetched successfully", data: serviceData });
  } catch (error) {
    res.status(500).json({ message: "Error fetching service", error: error.message });
  }
});


// ================== MULTI DELETE API ==================
serviceRouter.delete("/deleteMany/:id", async (req, res) => {
  try {
    const data = await service.findByIdAndDelete(req.params.id)
    res.send(data, "+++++++++++++++++++++++++++++++++")
  } catch (error) {
    console.log(error)
  }
})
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
