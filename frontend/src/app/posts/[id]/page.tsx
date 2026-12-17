"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Loading } from "@/components/loading";
import type { Post } from "@/lib/types";

function PostDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, token } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    apiFetch<Post>(`/posts/${params.id}`)
      .then(setPost)
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Could not load post.");
      });
  }, [params.id]);

  async function handleDelete() {
    if (!token || !post || !window.confirm(`Delete "${post.title}"?`)) {
      return;
    }

    setDeleting(true);
    try {
      await apiFetch<Post>(`/posts/${post.id}`, {
        method: "DELETE",
        token,
      });
      router.push("/posts");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete post.");
    } finally {
      setDeleting(false);
    }
  }

  if (error && !post) {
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

  const isOwner = user?.id === post.author_id;

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <Link
        href="/posts"
        className="text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        &larr; Back to posts
      </Link>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <p className="text-sm font-semibold text-blue-600">{post.author.name}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
          {post.title}
        </h1>
        <time className="mt-4 block text-sm text-slate-500">
          Published {new Date(post.created_at).toLocaleDateString()}
        </time>

        <div className="mt-8 border-t border-slate-100 pt-8">
          <p className="whitespace-pre-wrap text-base leading-8 text-slate-700">
            {post.content}
          </p>
        </div>

        {error ? (
          <p role="alert" className="mt-6 text-sm text-red-600">
            {error}
          </p>
        ) : null}

        {isOwner ? (
          <div className="mt-8 flex gap-3 border-t border-slate-100 pt-6">
            <Link
              href={`/posts/${post.id}/edit`}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Edit post
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              {deleting ? "Deleting..." : "Delete post"}
            </button>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function PostDetailPage() {
  return (
    <Suspense fallback={<Loading label="Loading post..." />}>
      <PostDetailContent />
    </Suspense>
  );
}
