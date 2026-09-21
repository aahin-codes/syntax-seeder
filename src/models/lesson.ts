import { Schema, model, models } from "mongoose";

const  lessonSchema = new Schema({
    _id: String,
    moduleId: String,
    title:String,
    slug: String,
    estimatedTime:Number,
    author:String,
    lastUpdated: Date,
    order: Number
}, {
    _id: false,         // Stops Mongoose from forcing an implicit ObjectId
    timestamps: true    // Automatically handles createdAt and updatedAt
})

const  lessonModel = models.Lesson || model("Lesson",  lessonSchema);

export default  lessonModel;