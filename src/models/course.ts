import { Schema, model, models } from "mongoose";

const courseSchema = new Schema({
    _id: String,
    title: String,
    slug: String,
    category: String,
    // description: String,
    createdAt: Date,
    updatedAt: Date
})

const courseModel = models.Course || model("Course", courseSchema);

export default courseModel;

