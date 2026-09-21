import { Schema, model, models } from "mongoose";

const contentSchema = new Schema({
    _id:String,
    lessonId: String,
    content:{
        type:[Schema.Types.Mixed],
        default:[]
    },
    
})

const contentModel = models.Content || model("Content", contentSchema);

export default contentModel;