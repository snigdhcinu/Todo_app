import { Schema, Types } from "mongoose";

// TODO: @snigdh | re-think indexing for which fields.
const title         = {type: String, required: true,  trim: true};
const details       = {type: String, required: false, trim: true, default: ""};
const createdAt     = {type: Date,   required: true, default: Date.now};
// TODO: @snigdh | temporary default until a users microservice is added.
// Once users service is implemented, consider switching this to `Types.ObjectId`.
//const createdBy     = {type: Types.ObjectId, required: true, ref: "User", index: true};
const createdBy     = {type: String, required: true, ref: "User", index: true, default: "root"};
const priority      = {type: String, enum: ["yesterday", "now", "tomorrow", "later"], default: "tomorrow"};
const deadline      = {type: Date, required: false, default: null};
const currentStatus = {type: String, enum: ["pending", "ongoing", "done"], default: "pending", index: true};

const TaskSchema = new Schema({
    title,
    details,
    createdAt,
    createdBy,
    priority,
    deadline,
    currentStatus,
});

// Sample secondary indexes
/*
TaskSchema.index({ ownerId: 1, status: 1 });
TaskSchema.index({ ownerId: 1, dueDate: 1 });
*/

export default TaskSchema;