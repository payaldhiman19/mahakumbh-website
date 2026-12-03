
// import { NextRequest, NextResponse } from "next/server";
// import connectDB from "@/lib/db";
// import ImageModel from "@/models/image";
// import { getAdmin } from "@/lib/auth";
// import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
// import { adapter } from "next/dist/server/web/adapter";

// export const runtime = "nodejs";

// //cloudinary configuration
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });


// //POST  :  Upload image
// export async function POST(request:NextRequest){
//     try{
//         //check admin authentication
//         const admin =await getAdmin();
//         if(!admin){
//             return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//             );
//         }
//         const formData=await request.formData();
//         const file=formData.get("image");
//         const title=formData.get("title");
//         const section=formData.get("section");
//         const altText=formData.get("altText");


//         //validate required fields
//         if(   !(file instanceof File) ||
//       typeof title !== "string" ||
//       !title.trim() ||
//       typeof section !== "string" ||
//       !section.trim()
//     ){
//             return NextResponse.json(
//         { success: false, message: "Image, title and section are required" },
//         { status: 400 }
//       );
//         }
//     }

// }