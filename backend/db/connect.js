import mongoose, { mongo } from "mongoose";

export const connectDB = async (uri) => {
    mongoose.set ("strictQuery", true);

    const opts = {
        serverSelectionTimeoutMS: 5000,
    };

    await mongoose.connect(uri, opts);
}