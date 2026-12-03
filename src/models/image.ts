import mongoose, { Schema } from "mongoose";
const ImageSchema=new Schema({

 title: {
      type: String,
      required: true,
      trim: true,
    },
    section: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    altText: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const ImageModel=mongoose.models.Image || 
mongoose.model("Image",ImageSchema);
export default ImageModel;