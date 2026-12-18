const express = require("express");
const multer = require("multer");
const {
  PutObjectCommand,
  GetObjectCommand
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const s3 = require("../config/s3");
const crypto = require("crypto");
const path = require("path");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  }
});

router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    const extension = path.extname(req.file.originalname).toLowerCase();
    const key = `donations/${crypto.randomUUID()}${extension}`;

    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype
      })
    );

    const imageUrl = await getSignedUrl(
      s3,
      new GetObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key
      }),
      { expiresIn: 3600 }
    );

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully to AWS S3",
      imageKey: key,
      imageUrl
    });

  } catch (error) {
    console.error("S3 UPLOAD ERROR:", error);

    res.status(500).json({
      success: false,
      errorName: error.name,
      errorMessage: error.message,
      errorCode: error.Code,
      httpStatus: error.$metadata?.httpStatusCode
    });
  }
});

module.exports = router;
