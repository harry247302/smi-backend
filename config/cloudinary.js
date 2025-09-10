const cloudinary = require("cloudinary").v2;
const multer = require("multer");

const storage = multer.memoryStorage();

cloudinary.config({
  cloud_name: "dkdiptzep",
  api_key: "241815448464317",
  api_secret: "kRJNL1kSlMYI0Hna_O3BBgUncyY",
});

// Upload buffer to Cloudinary
const uploadBufferToCloudinary = (buffer, folder = "audience-poll/profiles") =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image", overwrite: true },
      (err, res) => {
        if (err) return reject(err);
        resolve(res?.secure_url || res?.url || null);
      }
    );
    stream.end(buffer);
  });

// Multer file filter
const fileFilter = (req, file, cb) => {
  if (/^image\/(png|jpe?g|webp)$/i.test(file.mimetype)) return cb(null, true);
  cb(new Error("Only image files are allowed"));
};

// Multer setup
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter,
});

// ✅ Export all in one object
module.exports = { cloudinary, upload, uploadBufferToCloudinary };
