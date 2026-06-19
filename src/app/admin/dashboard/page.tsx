"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Briefcase, Tags, FileText, Star } from "lucide-react";

export default function DashboardHome() {
  const [stats, setStats] = useState({
    categories: 0,
    businesses: 0,
    premiumBusinesses: 0,
    posts: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [
        { count: catCount },
        { count: bizCount },
        { count: premiumCount },
        { count: postCount }
      ] = await Promise.all([
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('businesses').select('*', { count: 'exact', head: true }),
        supabase.from('businesses').select('*', { count: 'exact', head: true }).eq('is_premium', true),
        supabase.from('posts').select('*', { count: 'exact', head: true })
      ]);

      setStats({
        categories: catCount || 0,
        businesses: bizCount || 0,
        premiumBusinesses: premiumCount || 0,
        posts: postCount || 0,
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Хянах самбар</h1>
        <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-widest">Системийн үндсэн статистик үзүүлэлтүүд</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Categories Stat Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.03)] transition-all flex items-center justify-between group">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Нийт ангилал</h3>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.categories}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-all group-hover:scale-110">
            <Tags size={20} />
          </div>
        </div>
        
        {/* Businesses Stat Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.03)] transition-all flex items-center justify-between group">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Нийт бизнес</h3>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.businesses}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-all group-hover:scale-110">
            <Briefcase size={20} />
          </div>
        </div>
        
        {/* Premium Stat Card (Highlighted) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(99,102,241,0.06)] border-l-4 border-l-indigo-600 transition-all flex items-center justify-between group">
          <div>
            <h3 className="text-indigo-600 text-xs font-bold uppercase tracking-wider">Premium бизнес</h3>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.premiumBusinesses}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center transition-all group-hover:scale-110">
            <Star size={20} fill="currentColor" />
          </div>
        </div>
        
        {/* Posts Stat Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.03)] transition-all flex items-center justify-between group">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">Идэвхтэй зар</h3>
            <p className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.posts}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center transition-all group-hover:scale-110">
            <FileText size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
