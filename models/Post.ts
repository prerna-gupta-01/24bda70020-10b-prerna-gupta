import { Schema, model, models } from "mongoose";

const PostSchema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Post = models.Post || model("Post", PostSchema);
export default Post;