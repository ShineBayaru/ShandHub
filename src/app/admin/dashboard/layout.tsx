"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, LayoutDashboard, Briefcase, Tags, FileText } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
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

  if (loading) return <div className="min-h-screen flex items-center justify-center">Уншиж байна...</div>;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-gray-800">ShandHub Admin</h1>
        </div>
        <nav className="p-4 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
            <LayoutDashboard size={20} />
            <span>Хянах самбар</span>
          </Link>
          <Link href="/admin/dashboard/categories" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
            <Tags size={20} />
            <span>Ангилал</span>
          </Link>
          <Link href="/admin/dashboard/businesses" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
            <Briefcase size={20} />
            <span>Бизнесүүд</span>
          </Link>
          <Link href="/admin/dashboard/posts" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
            <FileText size={20} />
            <span>Зар / Мэдээ</span>
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-md w-full"
          >
            <LogOut size={20} />
            <span>Гарах</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}
