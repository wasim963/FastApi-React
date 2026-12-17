"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useRequiredAuth } from "@/lib/use-required-auth";
import { Loading } from "@/components/loading";
import type { User } from "@/lib/types";

type EditProfileFormProps = {
  user: User;
  token: string;
  onSaved: () => Promise<void>;
};

function EditProfileForm({ user, token, onSaved }: EditProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await apiFetch<User>(`/users/${user.id}`, {
        method: "PUT",
        token,
        body: { name, email, password },
      });
      await onSaved();
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update profile.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
          Name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
        <p className="mt-2 text-xs text-slate-500">
          Enter your current password or choose a new password.
        </p>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        {submitting ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}

export default function EditProfilePage() {
  const { user, refreshUser } = useAuth();
  const { token, loading, authenticated } = useRequiredAuth();

  if (loading || !authenticated || !token || !user) {
    return <Loading label="Checking your profile..." />;
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
        Account settings
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Edit profile</h1>
      <EditProfileForm user={user} token={token} onSaved={refreshUser} />
    </div>
  );
}
