import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import RegisterForm from "@/components/auth/RegisterForm";

export default async function RegisterPage() {
  const session = await getServerSession(auth);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#7c3aed]/20 to-[#0f172a]">
      <div className="bg-slate-900/90 p-8 rounded-2xl shadow-lg w-full max-w-md border border-white/10">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Create your account
        </h1>
        <RegisterForm />
        <p className="text-gray-400 text-sm mt-6 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-400 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
