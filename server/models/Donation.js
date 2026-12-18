const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: true,
      trim: true
    },

    donorEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    item: {
      type: String,
      required: true,
      enum: [
        "Blankets",
        "Winter Jackets",
        "Sweaters",
        "Gloves",
        "Woollen Socks",
        "Other"
      ]
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    imageKey: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Available", "Claimed", "Delivered"],
      default: "Available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
