"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import CommentsSection from "@/components/CommentsSection";

type Post = {
  _id: string;
  title: string;
  description: string;
};

export default function SinglePostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [post, setPost] = useState<Post | null>(null);
  const [postId, setPostId] = useState("");

  useEffect(() => {
    async function load() {
      const resolved = await params;
      setPostId(resolved.id);
      const res = await axios.get(`/api/posts/${resolved.id}`);
      setPost(res.data);
    }
    load();
  }, [params]);

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="mt-2">{post.description}</p>
      <CommentsSection postId={postId} />
    </div>
  );
}