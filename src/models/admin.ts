import { Schema, model, models } from "mongoose";

const schema = new Schema({ email: { type: String, unique: true, required: true }, password: { type: String, required: true } });
export const Admin=models.Admin || model("Admin",schema);
