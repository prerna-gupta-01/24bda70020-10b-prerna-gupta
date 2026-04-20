"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Comment = {
  _id: string;
  content: string;
};

export default function CommentsSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState("");

  const loadComments = async () => {
    try {
      const res = await axios.get(`/api/posts/${postId}/comments`);
      setComments(res.data);
    } catch {
      setComments([]);
    }
  };

  const addComment = async () => {
    if (!content.trim()) return;
    await axios.post(`/api/posts/${postId}/comments`, { content });
    setContent("");
    loadComments();
  };

  useEffect(() => {
    loadComments();
  }, [postId]);

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-bold">Comments</h3>

      <div className="flex gap-2">
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write comment"
          className="flex-1 border p-2"
        />
        <button onClick={addComment} className="rounded bg-blue-600 px-3 py-2 text-white">
          Add
        </button>
      </div>

      {comments.map((comment) => (
        <div key={comment._id} className="rounded border p-2">
          {comment.content}
        </div>
      ))}
    </div>
  );
}