import mongoose, { Schema, Document } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IUser extends Document {
    id: string;
    name: string;
    email: string;
    password: string;
}

const userSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true, default: uuidv4 },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });

userSchema.pre<IUser>("save", function (next) {
    if (!this.id) this.id = uuidv4();
    next();
});

export const User = mongoose.model<IUser>("User", userSchema);