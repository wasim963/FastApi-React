"use client";

import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useRequiredAuth } from "@/lib/use-required-auth";
import { PostForm } from "@/components/post-form";
import { Loading } from "@/components/loading";
import type { Post } from "@/lib/types";

export default function CreatePostPage() {
  const router = useRouter();
  const { token, loading, authenticated } = useRequiredAuth();

  async function handleSubmit(data: { title: string; content: string }) {
    if (!token) {
      throw new Error("Please log in again.");
    }
    const post = await apiFetch<Post>("/posts/", {
      method: "POST",
      token,
      body: data,
    });
    router.push(`/posts/${post.id}`);
  }

  if (loading || !authenticated) {
    return <Loading label="Checking your session..." />;
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
        New story
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Create a post</h1>
      <p className="mt-3 text-sm leading-6 text-slate-500">
        Share a clear title and a detailed post with the community.
      </p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <PostForm submitLabel="Publish post" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
