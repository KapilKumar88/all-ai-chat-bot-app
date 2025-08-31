import { auth } from "@/auth";
import NavBar from "./_partials/nav-bar";
import SideBar from "./_partials/side-bar";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function ApplicationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(auth);
  if (!session) {
    redirect("/login");
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#7c3aed]/20 to-[#0f172a]">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_#7c3aed33,_#0f172a80,_#0f172a)]"></div>
      <div className="fixed inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,_transparent,_#06b6d40c,_transparent)] animate-pulse"></div>

      {/* Sidebar */}
      <SideBar />

      {/* Top Bar */}
      <NavBar />

      {/* Main Content */}
      <main className="ml-64 pt-16 p-8 relative z-10">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
