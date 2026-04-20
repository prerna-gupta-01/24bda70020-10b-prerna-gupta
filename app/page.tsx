"use client";

import PostsList from "@/components/PostsList";
import { useAuthStore } from "@/store/useAuthStore";
import axios from "axios";
import { useState } from "react";

export default function HomePage() {
  const { user, _hasHydrated } = useAuthStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = async () => {
    if (!title || !description) return;
    await axios.post("/api/posts", { title, description });
    setTitle("");
    setDescription("");
    window.location.reload();
  };

  if (!_hasHydrated) return <p>Loading...</p>;
  if (!user) return <p>Please login first.</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">All Posts</h1>

      <div className="mb-6 space-y-3 rounded border p-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="w-full border p-2"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Post description"
          className="w-full border p-2"
        />
        <button
          onClick={handleCreate}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Create Post
        </button>
      </div>

      <PostsList />
    </div>
  );
}