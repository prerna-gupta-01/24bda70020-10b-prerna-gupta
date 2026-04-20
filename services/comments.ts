import { connectDB } from "@/lib/db";
import Comment from "@/models/Comment";

export async function getCommentsByPost(postId: string) {
  await connectDB();
  return await Comment.find({ postId }).sort({ createdAt: -1 });
}

export async function createComment(data: {
  postId: string;
  userId: string;
  content: string;
}) {
  await connectDB();
  return await Comment.create(data);
}