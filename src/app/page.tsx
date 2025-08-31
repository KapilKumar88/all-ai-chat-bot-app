import Link from "next/link";
import { getServerSession } from "next-auth";
import { auth } from "@/auth";

export default async function Home() {
  const session = await getServerSession(auth);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#7c3aed]/20 to-[#0f172a]">
      <div className="bg-slate-900/90 p-10 rounded-2xl shadow-2xl border border-white/10 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-white mb-4 text-center drop-shadow-lg">
          Application
        </h1>
        <p className="text-gray-300 mb-8 text-center max-w-md">
          Welcome to your all-in-one AI chat application.{" "}
          {session
            ? "Go to your dashboard to get started!"
            : "Sign in or register to get started!"}
        </p>
        <div className="flex gap-6">
          {session ? (
            <Link
              href="/dashboard"
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all shadow-md"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all shadow-md"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold hover:from-purple-600 hover:to-cyan-600 transition-all shadow-md"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
