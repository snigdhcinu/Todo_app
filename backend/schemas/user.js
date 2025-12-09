import { Schema, Types } from "mongoose";

const userId    = {type: Types.ObjectId, auto: true};
const firstName = {type: String, required: true, trim: true};
const lastName  = {type: String, required: true, trim: true};
const email     = {type: String, required: true, unique: true, lowercase: true, trim: true};
// TODO: @snigdh | encrypt password before storing instead of plain string
const password  = {type: String, required: true};
const createdAt = {type: Date, required: true, default: Date.now};

const UserSchema = new Schema({
    userId,
    firstName,
    lastName,
    email,
    password,
    createdAt,
});

export default UserSchema;
