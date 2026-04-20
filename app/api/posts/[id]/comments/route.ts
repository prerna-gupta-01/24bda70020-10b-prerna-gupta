import { NextRequest, NextResponse } from "next/server";
import { getSession, unauthorized } from "@/lib/api-utils";
import { createComment, getCommentsByPost } from "@/services/comments";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const { id } = await params;
  const comments = await getCommentsByPost(id);
  return NextResponse.json(comments);
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const { id } = await params;
  const { content } = await req.json();

  if (!content) {
    return NextResponse.json({ message: "Comment required" }, { status: 400 });
  }

  const comment = await createComment({
    postId: id,
    userId: String(session.id),
    content,
  });

  return NextResponse.json({ message: "Comment added", comment });
}