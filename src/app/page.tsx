"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, MapPin, Star, Heart } from "lucide-react";

export default function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredBiz, setFeaturedBiz] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    // We only want to set state once to avoid cascading renders, and since the user
    // starts with empty liked array, we can initialize it via a separate effect or just
    // ensure we don't cause an infinite loop. We'll set it once on mount.
    const savedLikes = localStorage.getItem("shandhub_likes");
    let initialLikes: string[] = [];
    if (savedLikes) {
      initialLikes = JSON.parse(savedLikes);
      // We will update the state, but we should make sure this effect runs only once
    }

    const fetchData = async () => {
      // Fetch categories
      const { data: cats } = await supabase.from("categories").select("*").order("name");
      
      // Fetch featured (premium) businesses
      const { data: biz } = await supabase
        .from("businesses")
        .select("id, name, slug, phone, is_premium, likes_count, categories(name)")
        .eq("is_premium", true)
        .order("likes_count", { ascending: false })
        .limit(6);
        
      if (cats) setCategories(cats);
      if (biz) setFeaturedBiz(biz);
      if (initialLikes.length > 0) setLiked(initialLikes);
    };
    
    fetchData();
  }, []);

  const handleLike = async (e: React.MouseEvent, id: string) => {
    e.preventDefault(); // Prevent navigating if clicked inside a link
    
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/biz?search=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push(`/biz`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header / Hero */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black text-gray-900 tracking-tighter">
            Shand<span className="text-primary">Hub</span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-primary">Нүүр</Link>
            <Link href="/biz" className="hover:text-primary">Бүх бизнес</Link>
            <Link href="/jobs" className="hover:text-primary">Ажлын зар</Link>
          </div>
        </div>
      </header>

      <main>
        {/* Search Section */}
        <section className="bg-primary text-white py-16 md:py-24 px-4">
          <div className="container mx-auto max-w-3xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Сайншанд хотын бүх үйлчилгээг нэг дороос</h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">Хайсан бүхнээ хурдан бөгөөд хялбар олоорой</p>
            
            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-12 pr-4 py-4 rounded-full text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
                placeholder="Юу хайж байна вэ? (Ж нь: Үсчин, Ресторан...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute inset-y-2 right-2 px-6 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition">
                Хайх
              </button>
            </form>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-gray-900">Ангилал</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link href={`/biz?category=${cat.slug}`} key={cat.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary transition text-center group">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon || '📌'}</div>
                <h3 className="font-medium text-gray-800">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Businesses */}
        <section className="py-12 bg-white border-t border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" /> Онцлох бизнесүүд
                </h2>
                <p className="text-gray-500 mt-1">Хамгийн эрэлттэй, үнэлгээ өндөртэй газрууд</p>
              </div>
              <Link href="/biz" className="text-primary font-medium hover:underline hidden md:block">Бүгдийг харах →</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBiz.map((biz) => (
                <Link href={`/biz/${biz.slug}`} key={biz.id} className="block group">
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition">
                    <div className="h-48 bg-gray-200 relative">
                      {/* Image placeholder */}
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400">Зураг</div>
                      <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Star size={12} fill="currentColor" /> Premium
                      </div>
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
            
            <div className="mt-8 text-center md:hidden">
              <Link href="/biz" className="inline-block bg-gray-100 text-gray-800 px-6 py-3 rounded-full font-medium w-full">Бүгдийг харах</Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-black text-white mb-6">Shand<span className="text-primary">Hub</span></h2>
          <p className="mb-6 max-w-md mx-auto">Сайншанд хотын жижиг дунд бизнес эрхлэгчдийг дэмжих, олон нийтэд таниулах нэгдсэн мэдээллийн сан.</p>
          <div className="text-sm">
            © {new Date().getFullYear()} ShandHub. Бүх эрх хуулиар хамгаалагдсан.
          </div>
        </div>
      </footer>
    </div>
  );
}
