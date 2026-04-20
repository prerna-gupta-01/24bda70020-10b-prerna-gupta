"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function NavUser() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await axios.post("/api/auth/logout");
    logout();
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm">Hello, {user.name}</span>
      <button
        onClick={handleLogout}
        className="rounded bg-red-500 px-3 py-1 text-white"
      >
        Logout
      </button>
    </div>
  );
}