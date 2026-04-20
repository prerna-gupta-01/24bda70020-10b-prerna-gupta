"use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

type FormData = {
  name: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const router = useRouter();
  const { setUser } = useAuthStore();

  const onSubmit = async (data: FormData) => {
    try {
      const res = await axios.post("/api/auth/register", data);
      setUser(res.data.user);
      reset();
      router.push("/");
    } catch (error: any) {
      alert(error?.response?.data?.message || "Register failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <input {...register("name")} placeholder="Name" className="w-full border p-2" />
      <input {...register("email")} placeholder="Email" className="w-full border p-2" />
      <input {...register("password")} type="password" placeholder="Password" className="w-full border p-2" />
      <button className="rounded bg-blue-600 px-4 py-2 text-white">Register</button>
    </form>
  );
}