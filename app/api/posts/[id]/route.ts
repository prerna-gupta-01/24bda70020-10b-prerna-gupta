import { NextRequest, NextResponse } from "next/server";
import { getSession, unauthorized } from "@/lib/api-utils";
import { deletePost, getPostById } from "@/services/posts";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return NextResponse.json({ message: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const { id } = await params;
  const deleted = await deletePost(id, String(session.id));

  if (!deleted) {
    return NextResponse.json({ message: "Post not found or not yours" }, { status: 404 });
  }

  return NextResponse.json({ message: "Post deleted" });
}