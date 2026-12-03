import {SignJWT, jwtVerify} from "jose";
import {cookies} from "next/headers";

export const secret=new TextEncoder().encode(process.env.JWT_SECRET);
export const COOKIE = "admin-token";


export const signToken = async (id:string)=>
    //Stores the admin's ID in the JWT's sub (subject) field.
    new SignJWT({id}).setProtectedHeader({alg:"HS256"}).setSubject(id).setExpirationTime("7d").sign(secret);


    export async function  getAdmin(){
    const token= (await cookies()).get(COOKIE)?.value;
    if(!token) return null;
    try{  
        //if token exits verify it and return the admin's ID from the sub field of the JWT payload.   .payload.sub--This gives us the admin ID that we stored using .setSubject(id).
        return (await jwtVerify(token,secret)).payload.sub?? null;
    } catch {
        return null;
    }
}