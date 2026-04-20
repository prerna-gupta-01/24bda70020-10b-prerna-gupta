import { NextRequest, NextResponse } from "next/server";
import { parse, serialize } from "cookie";
import { signToken, verifyToken } from "./jwt";

export async function createAuthCookie(response: NextResponse, user: any) {
  const token = await signToken({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  });

  const cookie = serialize("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  response.headers.set("Set-Cookie", cookie);
  return response;
}

export async function getSession(req: NextRequest) {
  const cookieHeader = req.headers.get("cookie");
  if (!cookieHeader) return null;

  const cookies = parse(cookieHeader);
  const token = cookies.token;
  if (!token) return null;

  const payload = await verifyToken(token);
  return payload;
}

export function unauthorized() {
  return NextResponse.json(
    { success: false, message: "Unauthorized" },
    { status: 401 }
  );
}