"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Post = {
  _id: string;
  title: string;
  description: string;
};

export default function MyPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    axios.get("/api/posts/mine").then((res) => setPosts(res.data)).catch(() => setPosts([]));
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My Posts</h1>
      {posts.map((post) => (
        <div key={post._id} className="mb-3 rounded border p-3">
          <h2 className="font-bold">{post.title}</h2>
          <p>{post.description}</p>
        </div>
      ))}
    </div>
  );
}