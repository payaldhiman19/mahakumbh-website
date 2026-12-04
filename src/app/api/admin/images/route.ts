
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import connectDB from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import ImageModel from "@/models/image";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_SIZE = 4 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
];

export async function POST(req: NextRequest) {
  try {
    // Check admin login
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();

    const file = formData.get("image");
    const title = formData.get("title");
    const section = formData.get("section");
    const altText = formData.get("altText");

    // Validate fields
    if (
      !file ||
      !(file instanceof File) ||
      !title ||
      !section
    ) {
      return NextResponse.json(
        { message: "Image, title and section are required" },
        { status: 400 }
      );
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: "Only JPG, PNG, WEBP and SVG images are allowed" },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { message: "Image must be under 4MB" },
        { status: 400 }
      );
    }

    await connectDB();

    // Upload image to Cloudinary
    const buffer = Buffer.from(await file.arrayBuffer());

    const uploadResult = await new Promise<any>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "mahakumbh", resource_type: "image" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(buffer);
    });

    // Save image details in MongoDB
    const image = await ImageModel.create({
      title: String(title).trim(),
      section: String(section).trim(),
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      altText: String(altText || ""),
    });

    return NextResponse.json(
      { success: true, data: image },
      { status: 201 }
    );
  } catch (error) {
    console.error("Image Upload Error:", error);

    return NextResponse.json(
      { message: "Failed to upload image" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const section = req.nextUrl.searchParams.get("section");

    const filter = section ? { section } : {};

    const images = await ImageModel.find(filter).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: images,
    });
  } catch (error) {
    console.error("Fetch Images Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch images" },
      { status: 500 }
    );
  }
}
