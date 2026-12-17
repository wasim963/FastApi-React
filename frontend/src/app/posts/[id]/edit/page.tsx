"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useRequiredAuth } from "@/lib/use-required-auth";
import { PostForm } from "@/components/post-form";
import { Loading } from "@/components/loading";
import type { Post } from "@/lib/types";

function EditPostContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { token, loading, authenticated } = useRequiredAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authenticated) return;

    apiFetch<Post>(`/posts/${params.id}`)
      .then((data) => {
        if (data.author_id !== user?.id) {
          setError("You can only edit your own posts.");
          return;
        }

        setPost(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Could not load post.");
      });
  }, [authenticated, params.id, user?.id]);

  async function handleSubmit(data: { title: string; content: string }) {
    if (!token) {
      throw new Error("Please log in again.");
    }
    await apiFetch<Post>(`/posts/${params.id}`, {
      method: "PUT",
      token,
      body: data,
    });
    router.push(`/posts/${params.id}`);
  }

  if (loading || !authenticated) {
    return <Loading label="Checking your session..." />;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12">
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error}
        </div>
      </div>
    );
  }

  if (!post) {
    return <Loading label="Loading post..." />;
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
        Edit story
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Edit post</h1>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <PostForm
          initialPost={post}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default function EditPostPage() {
  return (
    <Suspense fallback={<Loading label="Loading post..." />}>
      <EditPostContent />
    </Suspense>
  );
}
