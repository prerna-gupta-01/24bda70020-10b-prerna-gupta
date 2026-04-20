import { NextRequest, NextResponse } from "next/server";
import { getSession, unauthorized } from "@/lib/api-utils";
import { createPost, paginatePosts } from "@/services/posts";

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const page = Number(req.nextUrl.searchParams.get("page") || 1);
  const limit = Number(req.nextUrl.searchParams.get("limit") || 5);

  const data = await paginatePosts(page, limit);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const { title, description } = await req.json();

  if (!title || !description) {
    return NextResponse.json({ message: "Title and description required" }, { status: 400 });
  }

  const post = await createPost({
    userId: String(session.id),
    title,
    description,
  });

  return NextResponse.json({ message: "Post created", post });
}