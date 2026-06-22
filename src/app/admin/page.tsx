"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans antialiased selection:bg-[#FF4D00] selection:text-white">
      {/* Glow Decor Blobs */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-orange-500/5 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-md w-full bg-[#0b1026]/40 backdrop-blur-md rounded-3xl p-8 border border-white/5 shadow-2xl relative z-10 space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-black text-white tracking-tight group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg">
            <span className="w-8 h-8 rounded-lg bg-[#FF4D00] flex items-center justify-center text-white font-black text-lg transition-transform group-hover:rotate-6">S</span>
            Shand<span className="gradient-text font-black">Hub</span>
          </Link>
          <h2 className="mt-4 text-lg font-bold text-white tracking-tight">Админ хэсэг</h2>
          <p className="mt-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Зөвхөн админ нэвтрэх хэсэг
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">И-мэйл хаяг</label>
              <input
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/30 focus:border-[#FF4D00] transition"
                placeholder="admin@shandhub.mn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Нууц үг</label>
              <input
                type="password"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FF4D00]/30 focus:border-[#FF4D00] transition"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="text-rose-400 text-xs font-bold text-center bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">⚠️ {error}</div>}

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white py-3.5 px-4 rounded-xl text-sm font-bold shadow-lg transition active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
