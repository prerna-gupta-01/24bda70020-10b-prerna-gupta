import { Schema, model, models } from "mongoose";

const CommentSchema = new Schema(
  {
    postId: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    content: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Comment = models.Comment || model("Comment", CommentSchema);
export default Comment;