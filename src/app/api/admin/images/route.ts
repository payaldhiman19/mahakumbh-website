// import { NextRequest, NextResponse } from "next/server";
// import cloudinary from "@/lib/cloudinary";
// import connectDB from "@/lib/db";
// import { getAdmin } from "@/lib/auth";
// import ImageModel from "@/models/image";

// const PAGES = ["home", "about", "events", "gallery"];
// const TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
// const MAX = 4 * 1024 * 1024;

// const destroy = (id: string) => cloudinary.uploader.destroy(id).catch(() => null);
// const fail = (message: string, status = 400) =>
//   NextResponse.json({ message }, { status });

// export async function GET(req: NextRequest) {
//   try {
//     await connectDB();
//     const page = req.nextUrl.searchParams.get("page");
//     const images = await ImageModel.find(page ? { page } : {}).sort({ createdAt: -1 });
//     return NextResponse.json({ success: true, data: images });
//   } catch {
//     return fail("Failed to fetch images", 500);
//   }
// }

// // Upload into a slot. If the slot already has an image, it is replaced.
// export async function POST(req: NextRequest) {
//   try {
//     if (!(await getAdmin())) return fail("Unauthorized", 401);

//     const form = await req.formData();
//     const file = form.get("image");
//     const page = String(form.get("page") || "");
//     const slot = String(form.get("slot") || "").trim();
//     const title = String(form.get("title") || slot).trim();

//     if (!PAGES.includes(page) || !slot) return fail("Valid page and slot are required");
//     if (!(file instanceof File)) return fail("Image is required");
//     if (!TYPES.includes(file.type)) return fail("Only JPG, PNG, WEBP and SVG allowed");
//     if (file.size > MAX) return fail("Image must be under 4MB");

//     await connectDB();

//     const buffer = Buffer.from(await file.arrayBuffer());
//     const up = await new Promise<any>((resolve, reject) => {
//       cloudinary.uploader
//         .upload_stream({ folder: "mahakumbh", resource_type: "image" }, (err, res) =>
//           err || !res ? reject(err) : resolve(res)
//         )
//         .end(buffer);
//     });

//     const data = {
//       title,
//       page,
//       slot,
//       section: page,
//       imageUrl: up.secure_url,
//       publicId: up.public_id,
//     };

//     const old = await ImageModel.findOne({ page, slot });
//     const image = old
//       ? await ImageModel.findByIdAndUpdate(old._id, data, { new: true })
//       : await ImageModel.create(data);

//     if (old) await destroy(old.publicId); // only after the new one is saved

//     return NextResponse.json({ success: true, data: image }, { status: 201 });
//   } catch (e) {
//     console.error("Image upload error:", e);
//     return fail("Failed to upload image", 500);
//   }
// }

// // Move an existing (unsorted) image into a slot: body { id, page, slot, title }
// export async function PUT(req: NextRequest) {
//   try {
//     if (!(await getAdmin())) return fail("Unauthorized", 401);

//     const { id, page, slot, title } = await req.json();
//     if (!id || !PAGES.includes(page) || !slot) return fail("Invalid data");

//     await connectDB();
//     if (await ImageModel.findOne({ page, slot })) return fail("That slot already has an image", 409);

//     const image = await ImageModel.findByIdAndUpdate(
//       id,
//       { page, slot, section: page, ...(title ? { title } : {}) },
//       { new: true }
//     );
//     if (!image) return fail("Image not found", 404);
//     return NextResponse.json({ success: true, data: image });
//   } catch {
//     return fail("Failed to move image", 500);
//   }
// }

// export async function DELETE(req: NextRequest) {
//   try {
//     if (!(await getAdmin())) return fail("Unauthorized", 401);

//     const id = req.nextUrl.searchParams.get("id");
//     if (!id) return fail("id is required");

//     await connectDB();
//     const image = await ImageModel.findByIdAndDelete(id);
//     if (!image) return fail("Image not found", 404);
//     await destroy(image.publicId);
//     return NextResponse.json({ success: true });
//   } catch {
//     return fail("Failed to delete image", 500);
//   }
// }






import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import connectDB from "@/lib/db";
import { getAdmin } from "@/lib/auth";
import ImageModel from "@/models/image";

// export const runtime = "nodejs";

const PAGES = ["home", "about", "events", "gallery", "unsorted"];

const IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
];

const VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

const IMAGE_MAX = 4 * 1024 * 1024; // 4 MB
const VIDEO_MAX = 50 * 1024 * 1024; // 50 MB

const fail = (message: string, status = 400) =>
  NextResponse.json({ message }, { status });

const destroy = (id: string, mediaType: string = "image") =>
  cloudinary.uploader
    .destroy(id, {
      resource_type: mediaType === "video" ? "video" : "image",
    })
    .catch(() => null);

function validMediaUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

// GET: Fetch media
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const page = req.nextUrl.searchParams.get("page");

    const images = await ImageModel.find(
      page ? { page } : {}
    ).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: images,
    });
  } catch (error) {
    console.error("Media fetch error:", error);
    return fail("Failed to fetch media", 500);
  }
}

// POST: Upload media or save a media URL
export async function POST(req: NextRequest) {
  let uploadedPublicId = "";
  let uploadedMediaType = "image";

  try {
    if (!(await getAdmin())) {
      return fail("Unauthorized", 401);
    }

    await connectDB();

    const form = await req.formData();

    const page = String(form.get("page") || "");
    const slot = String(form.get("slot") || "").trim();
    const title = String(form.get("title") || slot).trim();

    const mediaType = String(form.get("mediaType") || "image");
    const mediaSource = String(form.get("mediaSource") || "upload");

    // Support old frontend field "image" as well as new "media"
    const file = form.get("media") || form.get("image");

    const mediaUrl = String(form.get("mediaUrl") || "").trim();

    if (!PAGES.includes(page) || !slot) {
      return fail("Valid page and slot are required");
    }

    if (!title) {
      return fail("Title is required");
    }

    if (!["image", "video"].includes(mediaType)) {
      return fail("Invalid media type");
    }

    if (!["upload", "url"].includes(mediaSource)) {
      return fail("Invalid media source");
    }

    let finalUrl = "";
    let publicId = "";

    if (mediaSource === "url") {
      if (!mediaUrl || !validMediaUrl(mediaUrl)) {
        return fail("Please provide a valid HTTP or HTTPS media URL");
      }

      finalUrl = mediaUrl;
    } else {
      if (!(file instanceof File)) {
        return fail("Please select a media file");
      }

      const allowedTypes =
        mediaType === "video" ? VIDEO_TYPES : IMAGE_TYPES;

      const maxSize =
        mediaType === "video" ? VIDEO_MAX : IMAGE_MAX;

      if (!allowedTypes.includes(file.type)) {
        return fail(
          mediaType === "video"
            ? "Only MP4, WEBM and MOV videos are allowed"
            : "Only JPG, PNG, WEBP and SVG images are allowed"
        );
      }

      if (file.size > maxSize) {
        return fail(
          mediaType === "video"
            ? "Video must be under 50 MB"
            : "Image must be under 4 MB"
        );
      }

      const buffer = Buffer.from(await file.arrayBuffer());

      uploadedMediaType = mediaType;

      const uploaded = await new Promise<any>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "mahakumbh",
              resource_type: mediaType === "video" ? "video" : "image",
            },
            (error, result) => {
              if (error || !result) {
                reject(error || new Error("Cloudinary upload failed"));
              } else {
                resolve(result);
              }
            }
          )
          .end(buffer);
      });

      finalUrl = uploaded.secure_url;
      publicId = uploaded.public_id;
      uploadedPublicId = publicId;
    }

    const old = await ImageModel.findOne({ page, slot });

    const data = {
      title,
      page,
      slot,
      section: page,
      imageUrl: finalUrl,
      publicId,
      mediaType,
      mediaSource,
    };

    const image = old
      ? await ImageModel.findByIdAndUpdate(old._id, data, {
          new: true,
          runValidators: true,
        })
      : await ImageModel.create(data);

    // Delete old Cloudinary asset only after the new media is saved.
    if (old?.publicId && old.publicId !== publicId) {
      await destroy(old.publicId, old.mediaType || "image");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Media saved successfully",
        data: image,
      },
      { status: 201 }
    );
  } catch (error) {
    // Clean up a newly uploaded asset if saving the database record failed.
    if (uploadedPublicId) {
      await destroy(uploadedPublicId, uploadedMediaType);
    }

    console.error("Media upload error:", error);
    return fail("Failed to save media", 500);
  }
}

// PUT: Move existing media into a slot
export async function PUT(req: NextRequest) {
  try {
    if (!(await getAdmin())) {
      return fail("Unauthorized", 401);
    }

    const { id, page, slot, title } = await req.json();

    if (!id || !PAGES.includes(page) || !slot) {
      return fail("Invalid data");
    }

    await connectDB();

    const existing = await ImageModel.findOne({
      page,
      slot,
      _id: { $ne: id },
    });

    if (existing) {
      return fail("That slot already has media", 409);
    }

    const image = await ImageModel.findByIdAndUpdate(
      id,
      {
        page,
        slot,
        section: page,
        ...(title ? { title } : {}),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!image) {
      return fail("Media not found", 404);
    }

    return NextResponse.json({
      success: true,
      data: image,
    });
  } catch (error) {
    console.error("Media move error:", error);
    return fail("Failed to move media", 500);
  }
}

// DELETE: Delete media
export async function DELETE(req: NextRequest) {
  try {
    if (!(await getAdmin())) {
      return fail("Unauthorized", 401);
    }

    const id = req.nextUrl.searchParams.get("id");

    if (!id) {
      return fail("id is required");
    }

    await connectDB();

    const image = await ImageModel.findByIdAndDelete(id);

    if (!image) {
      return fail("Media not found", 404);
    }

    // External URLs have no Cloudinary publicId.
    if (image.publicId) {
      await destroy(image.publicId, image.mediaType || "image");
    }

    return NextResponse.json({
      success: true,
      message: "Media deleted successfully",
    });
  } catch (error) {
    console.error("Media delete error:", error);
    return fail("Failed to delete media", 500);
  }
}
