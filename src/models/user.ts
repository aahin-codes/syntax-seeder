import { Schema, model, models } from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: false,
    },
    tier: {
        type: String,
        required: true,
        enum: ["free", "pro"],
        default: "free",
    },
    authProvider: { type: String, enum: ["credentials", "google"], default: "credentials", required: false }


    // isVerified: {
    //     required: true,
    //     type: Boolean,
    //     default: false
    // },
    // verification: {
    //     tokenHash: {
    //         type: String
    //     },
    //     expiresAt: {
    //         type: String
    //     }
    // }
}, {
    timestamps: true,
})

const userModel = models.User || model("User", userSchema);

export default userModel;