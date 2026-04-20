"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

type Post = {
  _id: string;
  title: string;
  description: string;
  authorName: string;
};

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadPosts = async () => {
    try {
      const res = await axios.get(`/api/posts?page=${page}&limit=5`);
      setPosts(res.data.posts);
      setTotalPages(res.data.totalPages);
    } catch {
      setPosts([]);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [page]);

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post._id} className="rounded border p-4">
          <h2 className="text-xl font-bold">{post.title}</h2>
          <p>{post.description}</p>
          <p className="text-sm text-gray-500">By {post.authorName}</p>
          <Link href={`/posts/${post._id}`} className="text-blue-600">
            View Details
          </Link>
        </div>
      ))}

      <div className="flex gap-2">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="rounded bg-gray-300 px-3 py-1"
        >
          Prev
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="rounded bg-gray-300 px-3 py-1"
        >
          Next
        </button>
      </div>
    </div>
  );
}