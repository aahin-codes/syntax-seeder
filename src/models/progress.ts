import { Schema, model, models } from "mongoose";

const progressSchema = new Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    courseId: {
        type: String,
        required: true
    },
    completedLessons: [{
        slug: { type: String, required: true },
        moduleId: { type: String, required: true }, // denormalized, avoids cross-referencing lessons collection later
        completedAt: { type: Date, default: Date.now },
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }

})

progressSchema.index({ userId: 1, courseId: 1 }, { unique: true });
const progressModel = models.Progress || model("Progress", progressSchema);

export default progressModel;
