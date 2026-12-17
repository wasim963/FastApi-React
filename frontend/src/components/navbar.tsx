"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/posts"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-950"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-sm text-white shadow-sm">
            P
          </span>
          Postly
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link
            href="/posts"
            className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            Posts
          </Link>

          {!loading && user ? (
            <>
              <Link
                href="/posts/new"
                className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              >
                Create
              </Link>
              <Link
                href="/profile"
                className="hidden rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 sm:inline-flex"
              >
                {user.name}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              >
                Log out
              </button>
            </>
          ) : !loading ? (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-3 py-2 text-white shadow-sm hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
