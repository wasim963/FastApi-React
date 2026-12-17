"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useRequiredAuth } from "@/lib/use-required-auth";
import { Loading } from "@/components/loading";

export default function ProfilePage() {
  const { user } = useAuth();
  const { loading, authenticated } = useRequiredAuth();

  if (loading || !authenticated) {
    return <Loading label="Checking your profile..." />;
  }

  if (!user) {
    return <Loading label="Loading profile..." />;
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
        Account
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Your profile</h1>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
          {user.name.slice(0, 1).toUpperCase()}
        </div>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Name
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">{user.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Email
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">{user.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Member since
            </dt>
            <dd className="mt-2 text-slate-700">
              {new Date(user.created_at).toLocaleDateString()}
            </dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <Link
            href="/profile/edit"
            className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Edit profile
          </Link>
        </div>
      </section>
    </div>
  );
}
