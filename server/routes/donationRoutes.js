const express = require("express");
const Donation = require("../models/Donation");
const s3 = require("../config/s3");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const router = express.Router();

// Create a new donation
router.post("/", async (req, res) => {
  try {
    const donation = await Donation.create({
      donorName: req.body.donorName,
      donorEmail: req.body.donorEmail,
      item: req.body.item,
      quantity: req.body.quantity,
      city: req.body.city,
      imageKey: req.body.imageKey || ""
    });

    res.status(201).json({
      success: true,
      message: "Donation created successfully",
      donation
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get all donations with temporary image URLs
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });

    const donationsWithImages = await Promise.all(
      donations.map(async (donation) => {
        const data = donation.toObject();

        if (data.imageKey) {
          data.imageUrl = await getSignedUrl(
            s3,
            new GetObjectCommand({
              Bucket: process.env.AWS_BUCKET_NAME,
              Key: data.imageKey
            }),
            { expiresIn: 3600 }
          );
        }

        return data;
      })
    );

    res.status(200).json({
      success: true,
      count: donationsWithImages.length,
      donations: donationsWithImages
    });
  } catch (error) {
    console.error("Get donations error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
