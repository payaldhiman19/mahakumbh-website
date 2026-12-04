
"use client";

import { useEffect, useState } from "react";
import {
  Image as ImageIcon,
  ImagePlus,
  Upload,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type MediaImage = {
  _id: string;
  title: string;
  section: string;
  imageUrl: string;
  altText: string;
  createdAt: string;
};

export default function MediaLibrary() {
  const [images, setImages] = useState<MediaImage[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [section, setSection] = useState("Gallery");
  const [altText, setAltText] = useState("");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch images
  async function fetchImages() {
    try {
      setLoading(true);

      const res = await fetch("/api/admin/images");
      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      setImages(result.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch images"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchImages();
  }, []);

  // Image preview
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Upload image
  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!file) {
      setError("Please select an image");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("image", file);
      formData.append("title", title);
      formData.append("section", section);
      formData.append("altText", altText);

      const res = await fetch("/api/admin/images", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.message);

      setSuccess("Image uploaded successfully!");
      setTitle("");
      setSection("Gallery");
      setAltText("");
      setFile(null);

      await fetchImages();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed"
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-8 p-6 md:p-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-[#a94f2d]">
          <ImageIcon size={22} />
          <span className="text-sm font-medium">Content Management</span>
        </div>

        <h1 className="mt-2 text-2xl font-semibold text-[#29251f]">
          Media Library
        </h1>

        <p className="mt-1 text-sm text-[#786f63]">
          Upload and manage images used across your MahaKumbh website.
        </p>
      </div>

      {/* Upload section */}
      <Card className="border-[#e8dfd2] shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-[#29251f]">
            Upload New Image
          </CardTitle>
          <CardDescription>
            Add an image to your website's media collection.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleUpload} className="grid gap-6 md:grid-cols-2">

            {/* Image selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Choose Image</label>

              <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#d9cabb] bg-[#faf7f0] p-4 text-center transition hover:border-[#a94f2d]">
                {preview ? (
                  <img
                    src={preview}
                    alt="Selected preview"
                    className="max-h-48 w-full rounded-md object-contain"
                  />
                ) : (
                  <>
                    <ImagePlus size={34} className="text-[#a94f2d]" />
                    <p className="mt-3 text-sm font-medium text-[#493326]">
                      Click to select an image
                    </p>
                    <p className="mt-1 text-xs text-[#786f63]">
                      JPG, PNG or WEBP · Maximum 4MB
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/svg+sxml"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>

              {file && (
                <p className="text-xs text-[#786f63]">{file.name}</p>
              )}
            </div>

            {/* Image details */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Image Title</label>
                <Input
                  placeholder="Enter image title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Website Section</label>
                <select
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-[#a94f2d]"
                >
                  <option value="Gallery">Gallery</option>
                  <option value="Events">Events</option>
                  <option value="Places">Places</option>
                  <option value="Hero">Hero</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Alt Text
                </label>
                <Input
                  placeholder="Describe the image"
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                disabled={uploading || !file}
                className="w-full bg-[#a94f2d] hover:bg-[#8f4329]"
              >
                {uploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Image
                  </>
                )}
              </Button>
            </div>
          </form>

          {error && (
            <p className="mt-4 text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="mt-4 text-sm text-green-700">{success}</p>
          )}
        </CardContent>
      </Card>

      {/* Uploaded images */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#29251f]">
              Uploaded Images
            </h2>
            <p className="text-sm text-[#786f63]">
              {images.length} images in your library
            </p>
          </div>

          <Button variant="outline" onClick={fetchImages}>
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-[#786f63]">
            Loading images...
          </div>
        ) : images.length === 0 ? (
          <Card className="border-dashed border-[#d9cabb] shadow-none">
            <CardContent className="flex flex-col items-center py-12 text-center">
              <ImageIcon size={36} className="text-[#a94f2d]" />
              <p className="mt-3 font-medium text-[#493326]">
                No images uploaded yet
              </p>
              <p className="mt-1 text-sm text-[#786f63]">
                Your uploaded images will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((image) => (
              <Card key={image._id} className="overflow-hidden border-[#e8dfd2] shadow-sm">
                <div className="aspect-[4/3] bg-[#f1eadd]">
                  <img
                    src={image.imageUrl}
                    alt={image.altText || image.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <CardContent className="space-y-2 p-4">
                  <h3 className="truncate font-medium text-[#29251f]">
                    {image.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#f1eadd] px-3 py-1 text-xs text-[#8f4329]">
                      {image.section}
                    </span>

                    <span className="text-xs text-[#786f63]">
                      {new Date(image.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
