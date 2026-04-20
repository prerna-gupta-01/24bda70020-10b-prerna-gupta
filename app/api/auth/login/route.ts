import { NextResponse } from "next/server";
import argon2 from "argon2";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createAuthCookie } from "@/lib/api-utils";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 400 });
    }

    const isMatch = await argon2.verify(user.password, password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 400 });
    }

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

    return await createAuthCookie(response, user);
  } catch {
    return NextResponse.json({ message: "Login failed" }, { status: 500 });
  }
}