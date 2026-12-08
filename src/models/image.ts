// import mongoose, { Schema } from "mongoose";

// const ImageSchema = new Schema(
//   {
//     title: { type: String, required: true, trim: true },
//     page: {
//       type: String,
//       enum: ["home", "about", "events", "gallery", "unsorted"],
//       default: "unsorted",
//     },
//     slot: { type: String, default: "", trim: true },
//     section: { type: String, default: "", trim: true }, // legacy
//     imageUrl: { type: String, required: true },
//     publicId: { type: String, required: true },
//     altText: { type: String, default: "" },
//     sourcePath: { type: String, unique: true, sparse: true },
//   },
//   { timestamps: true }
// );

// if (process.env.NODE_ENV !== "production" && mongoose.models.Image) {
//   delete mongoose.models.Image;
// }

// export default mongoose.models.Image || mongoose.model("Image", ImageSchema);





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

    // Image or video URL
    imageUrl: { type: String, required: true },

    // Cloudinary ID; empty for external URLs
    publicId: { type: String, default: "" },

    // Media configuration
    mediaType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },

    mediaSource: {
      type: String,
      enum: ["upload", "url"],
      default: "upload",
    },

    altText: { type: String, default: "" },

    sourcePath: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

if (process.env.NODE_ENV !== "production" && mongoose.models.Image) {
  delete mongoose.models.Image;
}

export default mongoose.models.Image || mongoose.model("Image", ImageSchema);
