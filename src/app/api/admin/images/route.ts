import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import connectDB from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import ImageModel from "@/models/image";

const PAGES = ["home", "about", "events", "gallery"];
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const MAX = 4 * 1024 * 1024;

const destroy = (id: string) => cloudinary.uploader.destroy(id).catch(() => null);
const fail = (message: string, status = 400) =>
  NextResponse.json({ message }, { status });

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const page = req.nextUrl.searchParams.get("page");
    const images = await ImageModel.find(page ? { page } : {}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: images });
  } catch {
    return fail("Failed to fetch images", 500);
  }
}

// Upload into a slot. If the slot already has an image, it is replaced.
export async function POST(req: NextRequest) {
  try {
    if (!(await getAdmin())) return fail("Unauthorized", 401);

    const form = await req.formData();
    const file = form.get("image");
    const page = String(form.get("page") || "");
    const slot = String(form.get("slot") || "").trim();
    const title = String(form.get("title") || slot).trim();

    if (!PAGES.includes(page) || !slot) return fail("Valid page and slot are required");
    if (!(file instanceof File)) return fail("Image is required");
    if (!TYPES.includes(file.type)) return fail("Only JPG, PNG, WEBP and SVG allowed");
    if (file.size > MAX) return fail("Image must be under 4MB");

    await connectDB();

    const buffer = Buffer.from(await file.arrayBuffer());
    const up = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "mahakumbh", resource_type: "image" }, (err, res) =>
          err || !res ? reject(err) : resolve(res)
        )
        .end(buffer);
    });

    const data = {
      title,
      page,
      slot,
      section: page,
      imageUrl: up.secure_url,
      publicId: up.public_id,
    };

    const old = await ImageModel.findOne({ page, slot });
    const image = old
      ? await ImageModel.findByIdAndUpdate(old._id, data, { new: true })
      : await ImageModel.create(data);

    if (old) await destroy(old.publicId); // only after the new one is saved

    return NextResponse.json({ success: true, data: image }, { status: 201 });
  } catch (e) {
    console.error("Image upload error:", e);
    return fail("Failed to upload image", 500);
  }
}

// Move an existing (unsorted) image into a slot: body { id, page, slot, title }
export async function PUT(req: NextRequest) {
  try {
    if (!(await getAdmin())) return fail("Unauthorized", 401);

    const { id, page, slot, title } = await req.json();
    if (!id || !PAGES.includes(page) || !slot) return fail("Invalid data");

    await connectDB();
    if (await ImageModel.findOne({ page, slot })) return fail("That slot already has an image", 409);

    const image = await ImageModel.findByIdAndUpdate(
      id,
      { page, slot, section: page, ...(title ? { title } : {}) },
      { new: true }
    );
    if (!image) return fail("Image not found", 404);
    return NextResponse.json({ success: true, data: image });
  } catch {
    return fail("Failed to move image", 500);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!(await getAdmin())) return fail("Unauthorized", 401);

    const id = req.nextUrl.searchParams.get("id");
    if (!id) return fail("id is required");

    await connectDB();
    const image = await ImageModel.findByIdAndDelete(id);
    if (!image) return fail("Image not found", 404);
    await destroy(image.publicId);
    return NextResponse.json({ success: true });
  } catch {
    return fail("Failed to delete image", 500);
  }
}