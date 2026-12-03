// src/models/booking.ts
import { Schema, model, models } from "mongoose";

const schema = new Schema(
  {
    package: { type: String, enum: ["basic", "premium"], required: true },
    price: { type: Number, required: true },

    // who is booking
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },

    // who the snan is for
    forWhom: {
      type: String,
      enum: ["Myself", "Father", "Mother", "Sister", "Brother", "Friend", "Other"],
      required: true,
    },
    relationOther: String, // only when forWhom is "Other"
    personName: { type: String, required: true },
    city: String,
    purpose: { type: String, required: true },
    message: String,

    // photo (stored on Cloudinary)
    photoUrl: { type: String, required: true },
    photoId: String,

    // Premium only
    instaHandle: String,
    instaDate: String,
    instaTime: String,

    status: { type: String, enum: ["pending", "confirmed", "done", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

export const Booking = models.Booking || model("Booking", schema);