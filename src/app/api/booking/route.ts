
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { getAdmin } from "@/lib/auth";
import connectDB from "@/lib/db";
import { Booking } from "@/models/booking";

// export const runtime = "nodejs";

const MAX_PHOTO_SIZE = 4 * 1024 * 1024;

const PRICES = {
  basic: 250,
  premium: 450,
};

// Zod validation schema
const BookingSchema = z.object({
  package: z.enum(["basic", "premium"]),
  name: z.string().trim().min(2, "Name is required"),
  phone: z.string().trim().min(10, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email"),

  forWhom: z.enum([
    "Myself",
    "Father",
    "Mother",
    "Sister",
    "Brother",
    "Friend",
    "Other",
  ]),

  relationOther: z.string().optional(),
  personName: z.string().trim().min(2, "Person name is required"),
  city: z.string().optional(),
  purpose: z.string().trim().min(1, "Purpose is required"),
  message: z.string().optional(),

  instaHandle: z.string().optional(),
  instaDate: z.string().optional(),
  instaTime: z.string().optional(),
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: NextRequest) {
  let uploadedPublicId: string | null = null;

  try {
    const formData = await request.formData();

    // Remove photo before validating text fields
    const formFields = Object.fromEntries(
      Array.from(formData.entries()).filter(
        ([key]) => key !== "photo"
      )
    );

    const parsed = BookingSchema.safeParse(formFields);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your details",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (
      data.forWhom === "Other" &&
      !data.relationOther?.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please specify relation" },
        { status: 400 }
      );
    }

    if (data.package === "premium" && !data.instaDate) {
      return NextResponse.json(
        { success: false, message: "Instagram date is required" },
        { status: 400 }
      );
    }

    // Validate photo
    const photo = formData.get("photo");

    if (
      !(photo instanceof File) ||
      !["image/jpeg", "image/png"].includes(photo.type) ||
      photo.size === 0 ||
      photo.size > MAX_PHOTO_SIZE
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Upload a JPG or PNG photo under 4 MB",
        },
        { status: 400 }
      );
    }

    // Upload photo to Cloudinary
    const buffer = Buffer.from(await photo.arrayBuffer());

    const upload = await new Promise<UploadApiResponse>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "mahakumbh/bookings",
              resource_type: "image",
            },
            (error, result) => {
              if (error || !result) {
                reject(error || new Error("Upload failed"));
              } else {
                resolve(result);
              }
            }
          )
          .end(buffer);
      }
    );

    uploadedPublicId = upload.public_id;

    await connectDB();

    const booking = await Booking.create({
      ...data,
      price: PRICES[data.package],
      photoUrl: upload.secure_url,
      photoId: upload.public_id,
      status: "pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking submitted successfully",
        data: {
          id: booking._id,
          price: booking.price,
          status: booking.status,
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create Booking Error:", error);

    // Delete uploaded photo if database save fails
    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedPublicId);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup error:", cleanupError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create booking",
      },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    // Only logged-in admin can view bookings
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const bookings = await Booking.find()
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        data: bookings,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Fetch Bookings Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch bookings" },
      { status: 500 }
    );
}
 
}
