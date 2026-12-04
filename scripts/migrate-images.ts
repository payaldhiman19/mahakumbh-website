
import { loadEnvConfig } from "@next/env";
import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";

loadEnvConfig(process.cwd());

async function migrateImages() {
  const { default: connectDB } = await import("../src/lib/db");
  const { default: ImageModel } = await import("../src/models/Image");
  const { v2: cloudinary } = await import("cloudinary");

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  const imagesFolder = path.join(process.cwd(), "public", "images");

  await connectDB();

  async function getImages(folder: string): Promise<string[]> {
    const entries = await fs.readdir(folder, { withFileTypes: true });

    const files = await Promise.all(
      entries.map(async (entry) => {
        const fullPath = path.join(folder, entry.name);

        if (entry.isDirectory()) {
          return getImages(fullPath);
        }

        if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
          return [fullPath];
        }

        return [];
      })
    );

    return files.flat();
  }

  try {
    const files = await getImages(imagesFolder);

    console.log(`Found ${files.length} images`);

    for (const file of files) {
      const relativePath = path
        .relative(imagesFolder, file)
        .split(path.sep)
        .join("/");

      // Skip images already migrated
      const existing = await ImageModel.findOne({
        sourcePath: relativePath,
      });

      if (existing) {
        console.log(`Skipped: ${relativePath}`);
        continue;
      }

      const section = path.dirname(relativePath);
      const filename = path.basename(file, path.extname(file));

      const title = filename
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

      let uploadedPublicId: string | undefined;

      try {
        // Upload to Cloudinary
        const uploaded = await cloudinary.uploader.upload(file, {
          folder: `mahakumbh/${section}`,
        });

        uploadedPublicId = uploaded.public_id;

        // Save details in MongoDB
        await ImageModel.create({
          title,
          section,
          imageUrl: uploaded.secure_url,
          publicId: uploaded.public_id,
          altText: title,
          sourcePath: relativePath,
        });

        console.log(`Uploaded: ${relativePath}`);
      } catch (error) {
        // Remove Cloudinary image if database save fails
        if (uploadedPublicId) {
          await cloudinary.uploader.destroy(uploadedPublicId);
        }

        console.error(`Failed: ${relativePath}`, error);
      }
    }

    console.log("Image migration completed!");
  } finally {
    await mongoose.disconnect();
  }
}

migrateImages().catch((error) => {
  console.error("Migration failed:", error);
  process.exitCode = 1;
});
