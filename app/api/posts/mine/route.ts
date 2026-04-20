import { NextRequest, NextResponse } from "next/server";
import { getSession, unauthorized } from "@/lib/api-utils";
import { getMyPosts } from "@/services/posts";

export async function GET(req: NextRequest) {
  const session = await getSession(req);
  if (!session) return unauthorized();

  const posts = await getMyPosts(String(session.id));
  return NextResponse.json(posts);
}