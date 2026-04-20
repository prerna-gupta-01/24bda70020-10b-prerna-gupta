import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import User from "@/models/User";

export async function paginatePosts(page = 1, limit = 5) {
  await connectDB();

  const skip = (page - 1) * limit;
  const posts = await Post.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean();
  const total = await Post.countDocuments();

  const userIds = posts.map((p: any) => p.userId);
  const users = await User.find({ _id: { $in: userIds } }).lean();

  const postsWithAuthor = posts.map((post: any) => {
    const user = users.find((u: any) => u._id.toString() === post.userId);
    return {
      ...post,
      authorName: user ? user.name : "Unknown",
    };
  });

  return {
    posts: postsWithAuthor,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getMyPosts(userId: string) {
  await connectDB();
  return await Post.find({ userId }).sort({ createdAt: -1 });
}

export async function getPostById(id: string) {
  await connectDB();
  return await Post.findById(id);
}

export async function createPost(data: {
  userId: string;
  title: string;
  description: string;
}) {
  await connectDB();
  return await Post.create(data);
}

export async function deletePost(id: string, userId: string) {
  await connectDB();
  return await Post.findOneAndDelete({ _id: id, userId });
}