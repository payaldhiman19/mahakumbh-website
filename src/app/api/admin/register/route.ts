import {NextResponse} from "next/server";
import bycrypt from "bcryptjs";
import connectDB from "@/lib/db";
import {Admin} from "@/models/admin";

export async function POST(req:Request){
    await connectDB();
    //once admin exists ,this route is closed
    if(await Admin.countDocuments({})>0){
        return NextResponse.json({error:"Admin already exists"}, {status:403});
    }
    const {email,password}=await req.json();
    if(!email || !password ||password.length<8)
        return NextResponse.json({error:"Invalid email or password"}, {status:400});
        await Admin.create({
            email:email.trim().toLowerCase(),
            password:await bycrypt.hash(password,12),
        });
    return NextResponse.json({ok:true},{status:201});
}
