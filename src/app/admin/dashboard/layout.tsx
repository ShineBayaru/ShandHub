"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LogOut, LayoutDashboard, Briefcase, Tags, FileText, ChevronRight } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin");
      } else {
        setLoading(false);
      }
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin");
  };

  const isActive = (path: string) => pathname === path;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-2">
          <span className="pulse-online"></span>
          <span className="font-bold text-slate-800 text-sm">Уншиж байна...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50/50 text-slate-800 font-sans antialiased overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-100 flex flex-col justify-between border-r border-slate-900 shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-6 border-b border-slate-900">
            <Link href="/" className="text-lg font-black tracking-tight flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-lg">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm transition-transform group-hover:rotate-6">S</span>
              <span className="text-white">Shand<span className="gradient-text font-black">Hub</span></span>
            </Link>
            <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1.5 ml-9">Админ удирдлага</span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {[
              { href: "/admin/dashboard", label: "Хянах самбар", icon: LayoutDashboard },
              { href: "/admin/dashboard/categories", label: "Ангилал", icon: Tags },
              { href: "/admin/dashboard/businesses", label: "Бизнесүүд", icon: Briefcase },
              { href: "/admin/dashboard/posts", label: "Зар / Мэдээ", icon: FileText }
            ].map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${active ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" : "text-slate-400 hover:text-white hover:bg-slate-900"}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={active ? "text-white" : "text-slate-400 group-hover:text-white"} />
                    <span>{item.label}</span>
                  </div>
                  {active && <ChevronRight size={12} className="text-indigo-200" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-slate-900">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-xl text-xs font-bold w-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            aria-label="Системээс гарах"
          >
            <LogOut size={16} />
            <span>Системээс гарах</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Glow Decor Blob */}
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <main className="flex-1 overflow-y-auto p-6 md:p-8 z-10 relative">
          {children}
        </main>
      </div>
    </div>
  );
}
