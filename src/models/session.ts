import mongoose, {model, Schema} from "mongoose";

const sessionSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId, ref:"User", required: true, index: true
    },
    refreshHashToken: {
        type: String, required:true
    },
    expiresAt:{
        type: Date, required: true
    },
    lastUsedAt:{
        type: Date, default: Date.now
    },
    revoked: { type: Boolean, default: false },
}, {
    timestamps:true
});

// auto-delete expired sessions from MongoDB
sessionSchema.index({expiresAt:1},{expireAfterSeconds:0})

const sessionModel = mongoose.models.Session || model("Session", sessionSchema);

export default sessionModel;