"use client";

import { FormEvent, useState } from "react";
import type { Post } from "@/lib/types";

type PostFormProps = {
  initialPost?: Pick<Post, "title" | "content">;
  submitLabel: string;
  onSubmit: (data: { title: string; content: string }) => Promise<void>;
};

export function PostForm({
  initialPost,
  submitLabel,
  onSubmit,
}: PostFormProps) {
  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [content, setContent] = useState(initialPost?.content ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await onSubmit({ title, content });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save post.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          placeholder="A clear, descriptive title"
        />
      </div>

      <div>
        <label
          htmlFor="content"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={9}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          placeholder="Write your post..."
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
      >
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
