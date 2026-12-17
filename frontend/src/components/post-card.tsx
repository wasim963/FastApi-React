"use client";

import Link from "next/link";
import { useState } from "react";
import { apiFetch, ApiError } from "@/lib/api";
import type { Post } from "@/lib/types";

type PostCardProps = {
  post: Post;
  currentUserId?: number;
  token?: string | null;
  onDelete?: (postId: number) => void;
};

export function PostCard({
  post,
  currentUserId,
  token,
  onDelete,
}: PostCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const isOwner = currentUserId === post.author_id;

  async function handleDelete() {
    if (!token || !window.confirm(`Delete "${post.title}"?`)) {
      return;
    }

    setDeleting(true);
    setError("");
    try {
      await apiFetch<Post>(`/posts/${post.id}`, {
        method: "DELETE",
        token,
      });
      onDelete?.(post.id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not delete post.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
            {post.author.name}
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-950">
            <Link href={`/posts/${post.id}`} className="hover:text-blue-700">
              {post.title}
            </Link>
          </h2>
        </div>
        <time className="shrink-0 text-xs text-slate-500">
          {new Date(post.created_at).toLocaleDateString()}
        </time>
      </div>

      <p className="line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
        {post.content}
      </p>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      ) : null}

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <Link
          href={`/posts/${post.id}`}
          className="text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          Read post
        </Link>
        {isOwner ? (
          <div className="flex gap-2">
            <Link
              href={`/posts/${post.id}/edit`}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        ) : null}
      </div>
    </article>
  );
}
