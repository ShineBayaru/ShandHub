"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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
    <div>
      <h1 className="text-2xl font-bold mb-6">Хянах самбар</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Нийт ангилал</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.categories}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Нийт бизнес</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.businesses}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 border-l-4 border-l-primary">
          <h3 className="text-primary text-sm font-medium">Premium бизнес</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.premiumBusinesses}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Идэвхтэй зар</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.posts}</p>
        </div>
      </div>
    </div>
  );
}
