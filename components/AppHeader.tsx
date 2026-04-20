"use client";

import Link from "next/link";
import NavUser from "./NavUser";

export default function AppHeader() {
  return (
    <header className="flex items-center justify-between border-b p-4">
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/my-posts">My Posts</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
      <NavUser />
    </header>
  );
}