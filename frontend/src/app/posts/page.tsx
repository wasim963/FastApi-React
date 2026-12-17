"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { PostCard } from "@/components/post-card";
import { Loading } from "@/components/loading";
import type { Post } from "@/lib/types";

export default function PostsPage() {
  const { user, token } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";

    apiFetch<Post[]>(`/posts/${query}`)
      .then((data) => {
        if (!cancelled) {
          setPosts(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load posts.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search]);

  function handleDelete(postId: number) {
    setPosts((current) => current.filter((post) => post.id !== postId));
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <section className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Community feed
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
            Latest posts
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Read ideas from the community, or share something of your own.
          </p>
        </div>
        {user ? (
          <Link
            href="/posts/new"
            className="inline-flex w-fit rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Create post
          </Link>
        ) : null}
      </section>

      <div className="mb-8">
        <label htmlFor="post-search" className="sr-only">
          Search posts
        </label>
        <input
          id="post-search"
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setLoading(true);
          }}
          placeholder="Search posts..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:max-w-md"
        />
      </div>

      {loading ? (
        <Loading label="Loading posts..." />
      ) : error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      ) : posts.length ? (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUserId={user?.id}
              token={token}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-slate-800">No posts found</h2>
          <p className="mt-2 text-sm text-slate-500">
            Try another search or create the first post.
          </p>
        </div>
      )}
    </div>
  );
}
