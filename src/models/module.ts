import { Schema, model, models } from "mongoose";

const moduleSchema = new Schema({
    _id: String,
    courseId: String,
    title: String,
    slug: String,
    level: String,
    order: Number,
    tier: {
        type: String,
        enum: ["free", "pro"],
        default: "free",
    }
}, {
    _id: false,         // Stops Mongoose from forcing an implicit ObjectId
    timestamps: true    // Automatically handles createdAt and updatedAt
})

const moduleModel = models.Module || model("Module", moduleSchema);

export default moduleModel;