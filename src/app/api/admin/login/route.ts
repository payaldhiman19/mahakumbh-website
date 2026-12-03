import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import { Admin } from "@/models/admin";
import { signToken, COOKIE } from "@/lib/auth";


export  async function POST(req: Request) {
    await connectDB();
    const { email, password } = await req.json();
    const admin = await Admin.findOne({ email:String(email).trim().toLowerCase() });


    if(!admin || !(await bcrypt.compare(password, admin.password)))
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    const res=NextResponse.json({ ok: true }, { status: 200 });
    res.cookies.set(COOKIE, await signToken(admin._id.toString()),
     { httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax", 
        maxAge: 60 * 60 * 24 * 7, // 7 days
         path: "/" // Set the cookie for the entire site
    });
    return res;
}