"use client";

import { useEffect, useState, Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { MapPin, Star, Heart } from "lucide-react";

function BizListContent() {
  const searchParams = useSearchParams();
  const searchCategory = searchParams.get("category");
  const searchQuery = searchParams.get("search");

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string | null>(searchCategory);
  const [liked, setLiked] = useState<string[]>([]);

  useEffect(() => {
    const savedLikes = localStorage.getItem("shandhub_likes");
    let initialLikes: string[] = [];
    if (savedLikes) {
      initialLikes = JSON.parse(savedLikes);
    }
    
    const fetchCategories = async () => {
      const { data } = await supabase.from("categories").select("*").order("name");
      if (data) setCategories(data);
      if (initialLikes.length > 0) setLiked(initialLikes);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchBusinesses = async () => {
      setLoading(true);
      let query = supabase
        .from("businesses")
        .select("id, name, slug, phone, is_premium, likes_count, categories!inner(slug, name)")
        .order("is_premium", { ascending: false })
        .order("likes_count", { ascending: false });

      if (activeCategory) {
        query = query.eq("categories.slug", activeCategory);
      }
      
      if (searchQuery) {
        query = query.ilike("name", `%${searchQuery}%`);
      }

      const { data } = await query;
      if (data) setBusinesses(data);
      setLoading(false);
    };

    fetchBusinesses();
  }, [activeCategory, searchQuery]);

  const handleLike = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    let newLikes = [...liked];
    if (liked.includes(id)) {
      newLikes = newLikes.filter(item => item !== id);
    } else {
      newLikes.push(id);
      await supabase.rpc('increment_like', { biz_id: id });
    }
    setLiked(newLikes);
    localStorage.setItem("shandhub_likes", JSON.stringify(newLikes));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black text-gray-900 tracking-tighter">
            Shand<span className="text-primary">Hub</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-primary">Нүүр</Link>
            <Link href="/biz" className="text-primary">Бүх бизнес</Link>
            <Link href="/jobs" className="hover:text-primary">Ажлын зар</Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Бүх бизнес</h1>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          <button 
            onClick={() => setActiveCategory(null)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${!activeCategory ? "bg-gray-900 text-white" : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"}`}
          >
            Бүгд
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === cat.slug ? "bg-gray-900 text-white" : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"}`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {searchQuery && (
          <p className="mb-6 text-gray-600">&quot;{searchQuery}&quot; хайлтад олдсон илэрц: {businesses.length}</p>
        )}

        {/* Business Grid */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Уншиж байна...</div>
        ) : businesses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100 text-gray-500">
            Илэрц олдсонгүй.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map((biz) => (
              <Link href={`/biz/${biz.slug}`} key={biz.id} className="block group">
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition">
                  <div className="h-48 bg-gray-200 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">Зураг</div>
                    {biz.is_premium && (
                      <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Star size={12} fill="currentColor" /> Premium
                      </div>
                    )}
                    <button 
                      onClick={(e) => handleLike(e, biz.id)}
                      className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition"
                    >
                      <Heart size={20} className={liked.includes(biz.id) ? "text-red-500 fill-red-500" : "text-gray-500"} />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-medium text-primary mb-1">{biz.categories?.name}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition">{biz.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><MapPin size={16} /> Сайншанд</span>
                      <span>📱 {biz.phone}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default function BizPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Уншиж байна...</div>}>
      <BizListContent />
    </Suspense>
  );
}
