import mongoose, { Schema } from "mongoose";

const ImageSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    page: {
      type: String,
      enum: ["home", "about", "events", "gallery", "unsorted"],
      default: "unsorted",
    },
    slot: { type: String, default: "", trim: true },
    section: { type: String, default: "", trim: true }, // legacy
    imageUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    altText: { type: String, default: "" },
    sourcePath: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== "production" && mongoose.models.Image) {
  delete mongoose.models.Image;
}

export default mongoose.models.Image || mongoose.model("Image", ImageSchema);