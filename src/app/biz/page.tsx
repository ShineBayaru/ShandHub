"use client";

import { useEffect, useState, Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function BizListContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search");
  const router = useRouter();

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const activeCategory = searchParams.get("category");
  const [liked, setLiked] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);
  
  // Filtering states
  const [selectedBags, setSelectedBags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("likes"); // "likes" or "name" or "newest"

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        .select("id, name, slug, phone, address, is_premium, likes_count, cover_image, gallery_images, created_at, categories!inner(slug, name)")
        .order("is_premium", { ascending: false });

      if (sortBy === "likes") {
        query = query.order("likes_count", { ascending: false });
      } else if (sortBy === "name") {
        query = query.order("name", { ascending: true });
      } else {
        query = query.order("created_at", { ascending: false });
      }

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
  }, [activeCategory, searchQuery, sortBy]);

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

    setBusinesses(prev => prev.map(biz => {
      if (biz.id === id) {
        return {
          ...biz,
          likes_count: liked.includes(id) ? Math.max(0, biz.likes_count - 1) : biz.likes_count + 1
        };
      }
      return biz;
    }));
  };

  const handleCategoryChange = (slug: string | null) => {
    const params = new URLSearchParams(window.location.search);
    if (slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }
    router.push(`/biz?${params.toString()}`);
  };

  const toggleBag = (bag: string) => {
    if (selectedBags.includes(bag)) {
      setSelectedBags(selectedBags.filter(b => b !== bag));
    } else {
      setSelectedBags([...selectedBags, bag]);
    }
  };

  const getShortCategoryName = (name: string) => {
    if (name.includes("Гоо сайхан")) return "Үсчин, Гоо сайхан";
    if (name.includes("Хүнсний")) return "Хүнс, Супермаркет";
    if (name.includes("Эмнэлэг")) return "Эрүүл мэнд, Эм";
    if (name.includes("Авто")) return "Авто засвар";
    if (name.includes("Боловсрол")) return "Боловсрол, Сургалт";
    return name;
  };

  const filteredBusinesses = businesses.filter(biz => {
    if (selectedBags.length === 0) return true;
    return selectedBags.some(bag => biz.address?.toLowerCase().includes(bag.toLowerCase()));
  });

  const currentCategoryObj = categories.find(c => c.slug === activeCategory);
  const pageTitle = currentCategoryObj ? getShortCategoryName(currentCategoryObj.name) : "Бүх үйлчилгээ, байгууллагууд";

  const getBannerImage = () => {
    switch (activeCategory) {
      case "salons":
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuDx3hwbDr7kYwrqMz8iPo-TXzRi6kftUsRHaxIsmGKhTA-P-xDHA-M06lc0HDJ9_XFSNrpXkbJZbgFd2u9ubnt2s9gKAcSsuTsBFOMyPYxommmIuOLTw6egElpm32cvnYjhc95AG_1M-9c2zjCwkhX180dM10svXGuvCsxu-NbjhlLm7SW1TN_JQJ5pTOWlug078tQYDOeYlW--_vM-MOchfcpu1d2J1NjmHAhdFfwnEJjCaq0PwfCh8vE1dqVSlyhg3vCPtux9Eu4";
      case "restaurants":
        return "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&auto=format&fit=crop&q=80";
      case "cafes":
        return "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80";
      case "hotels":
        return "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80";
      default:
        return "https://lh3.googleusercontent.com/aida-public/AB6AXuCWRsU4zk_UG6PXvCRg1CJcSz24xENjx6OdeYsGT0AqJO8RF3nle8aO8NbmLMKhaRvO17qRsB8DwHY_E85e2mk7pG9b0I05dwhDjzRhBaM_J_EMrMCQnNAhlA5cGQpidJuQNLRxeAabKcKy8ngy2ks9qCZ1BSRQgRG6Lt8bmIYDEjxK3NPFXsiKi5wEL8FTbvVlDJhbfs5ogEOHUG4zILKQas_pCtog3DOkvunAokbFgH3ht_q8Mv44zlbUy60JJ8LIN3fYKyPRAP4";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-100">
      {/* Navigation Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 w-full ${scrolled ? "bg-[#0f0d0c]/95 backdrop-blur-md border-b border-orange-950/20 shadow-lg text-white" : "bg-[#0f0d0c] border-b border-orange-950/10 text-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="h-20 flex items-center justify-between gap-4 md:gap-8">
            <div className="flex items-center gap-8 md:gap-12 shrink-0">
              <Link href="/" className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-lg">
                <span className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-black text-lg transition-transform group-hover:rotate-6">S</span>
                <span>Shand<span className="text-white font-black">Hub</span></span>
              </Link>
              <div className="hidden md:flex gap-6 items-center">
                <Link href="/biz" className={`text-sm font-bold hover:text-white transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-md ${!activeCategory ? "text-orange-500 font-extrabold" : "text-slate-300"}`}>
                  Бүх бизнес
                </Link>
              </div>
            </div>
            
            <div className="flex items-center gap-4 md:gap-6 justify-end flex-1">
              <div className="flex items-center gap-3 shrink-0">
                <Link href="/admin" className="hidden sm:inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-5 py-2.5 rounded-full transition-all text-center tracking-tight shadow-md hover:shadow-orange-600/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2">
                  Бизнес нэмэх
                </Link>
                <Link href="/admin" className="text-slate-300 font-bold text-xs md:text-sm hover:text-white transition-colors px-3 py-2 border border-transparent hover:border-slate-800 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2">
                  Нэвтрэх
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full z-10 relative">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[10%] left-[-200px] w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* Dynamic Category Ad Banner */}
        <section className="relative w-full h-[240px] rounded-3xl overflow-hidden mb-8 shadow-sm shrink-0 border border-slate-100">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent z-10 flex flex-col justify-center px-8 md:px-12">
            <span className="text-emerald-400 font-black text-xs tracking-wider mb-2 uppercase">ОНЦЛОХ ҮЙЛЧИЛГЭЭ</span>
            <h1 className="text-white text-3xl leading-tight mb-5 font-black tracking-tight">
              Танд хамгийн ойр<br />
              {activeCategory ? getShortCategoryName(currentCategoryObj?.name) : "Байгууллагууд"}
            </h1>
            <Link href="/admin" className="w-fit bg-white hover:bg-slate-50 text-slate-900 px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2">
              Энд бизнесээ нэмэх
            </Link>
          </div>
          <img 
            className="absolute inset-0 w-full h-full object-cover" 
            alt="Category banner image" 
            src={getBannerImage()}
          />
        </section>

        {/* Category horizontal filters */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 custom-scrollbar shrink-0">
          <button 
            onClick={() => handleCategoryChange(null)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 ${!activeCategory ? "bg-slate-900 text-white shadow-sm" : "bg-white text-slate-500 border border-slate-200/80 hover:bg-slate-50"}`}
          >
            Бүгд
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 ${activeCategory === cat.slug ? "bg-slate-900 text-white shadow-sm" : "bg-white text-slate-500 border border-slate-200/80 hover:bg-slate-50"}`}
            >
              <span className="text-[14px]">{cat.icon}</span> {getShortCategoryName(cat.name)}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-1/4 space-y-6 lg:sticky lg:top-24 h-fit shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.01)] border border-slate-100">
              <h3 className="text-md font-bold mb-5 border-b border-slate-100 pb-3 text-slate-900 tracking-tight">Шүүлтүүр</h3>
              
              {/* Location selection */}
              <div className="mb-5">
                <label className="text-xs font-bold block mb-3 text-slate-900 uppercase tracking-widest">Байршил (Баг)</label>
                <div className="space-y-2.5">
                  {["1-р баг", "2-р баг", "3-р баг", "4-р баг", "5-р баг"].map((bag) => (
                    <label key={bag} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        className="rounded text-brand-primary focus:ring-brand-primary h-4.5 w-4.5 cursor-pointer border-slate-300"
                        checked={selectedBags.includes(bag)}
                        onChange={() => toggleBag(bag)}
                      />
                      <span className={`text-sm font-semibold transition-colors ${selectedBags.includes(bag) ? "font-bold text-brand-primary" : "text-slate-500 group-hover:text-slate-900"}`}>
                        {bag}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="mb-2 border-t border-slate-100 pt-5">
                <label className="text-xs font-bold block mb-3 text-slate-900 uppercase tracking-widest">Үнийн дүн</label>
                <input className="w-full accent-indigo-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-lg" max="200000" min="10000" defaultValue="120000" step="5000" type="range" aria-label="Үнийн шүүлтүүр" />
                <div className="flex justify-between text-[11px] font-bold mt-1 text-slate-400">
                  <span>10,000₮</span>
                  <span>200,000₮+</span>
                </div>
              </div>
            </div>

            {/* Banner Ad Widget */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] relative overflow-hidden">
              <div className="absolute right-[-20px] bottom-[-20px] w-28 h-28 bg-indigo-500/5 blur-2xl rounded-full"></div>
              <h4 className="text-sm font-bold mb-2 text-slate-900 tracking-tight">Зар сурталчилгаа</h4>
              <p className="text-xs font-semibold text-slate-400 mb-4 leading-relaxed">Та өөрийн бизнесийн мэдээллээ вэбийн тохиромжтой байршилд сурталчлах боломжтой.</p>
              <Link href="/admin" className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl text-xs font-bold inline-block shadow-sm transition-all active:scale-95 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2">
                Холбоо барих
              </Link>
            </div>
          </aside>

          {/* Results List */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {pageTitle} ({filteredBusinesses.length})
              </h2>
              <select 
                className="border-none bg-transparent text-xs focus:ring-0 text-brand-primary py-2 px-3 rounded-lg cursor-pointer font-bold border border-slate-100 hover:bg-white transition-colors focus-visible:ring-2 focus-visible:ring-indigo-600"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Эрэмбэлэх төрөл"
              >
                <option value="likes">Онцлох (Үнэлгээгээр)</option>
                <option value="name">Нэрээр (А-Я)</option>
                <option value="newest">Шинэ нь эхэндээ</option>
              </select>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24 text-slate-500 font-bold gap-2">
                <span className="pulse-online"></span>
                Уншиж байна...
              </div>
            ) : filteredBusinesses.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 text-slate-400 font-medium shadow-sm max-w-xl mx-auto">
                📌 Хайлтын илэрцэд таарах байгууллага олдсонгүй.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredBusinesses.map((biz) => {
                  const isPremium = biz.is_premium;
                  
                  if (isPremium) {
                    const images: string[] = [];
                    if (biz.cover_image) images.push(biz.cover_image);
                    if (biz.gallery_images && Array.isArray(biz.gallery_images)) {
                      biz.gallery_images.forEach((img: string) => {
                        if (img && images.length < 3) images.push(img);
                      });
                    }
                    
                    return (
                      <article key={biz.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] hover:-translate-y-1 transition-all duration-400 flex flex-col md:flex-row h-full group">
                        {/* Image Bento Area */}
                        <div className="w-full md:w-2/5 relative shrink-0 min-h-[220px] md:min-h-full">
                          <div className="absolute top-4 left-4 z-10 bg-slate-900 text-white px-3 py-1 rounded-full flex items-center gap-1 text-[9px] font-black tracking-widest uppercase shadow-sm">
                            <span className="material-symbols-outlined text-[12px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            PREMIUM
                          </div>
                          
                          {/* Heart Icon Toggle */}
                          <button 
                            onClick={(e) => handleLike(e, biz.id)}
                            className="absolute top-4 right-4 bg-white/90 text-brand-primary w-11 h-11 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition shadow-sm cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                            aria-label={liked.includes(biz.id) ? "Сонгосон дуртай жагсаалтаас хасах" : "Дуртай жагсаалтад нэмэх"}
                          >
                            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: liked.includes(biz.id) ? "'FILL' 1" : "'FILL' 0" }}>
                              favorite
                            </span>
                          </button>

                          {images.length >= 3 ? (
                            <div className="grid grid-cols-3 grid-rows-2 h-full gap-1.5 min-h-[220px]">
                              <img className="col-span-2 row-span-2 w-full h-full object-cover" alt={biz.name} src={images[0]} loading="lazy" />
                              <img className="w-full h-full object-cover" alt={biz.name} src={images[1]} loading="lazy" />
                              <img className="w-full h-full object-cover" alt={biz.name} src={images[2]} loading="lazy" />
                            </div>
                          ) : images.length === 2 ? (
                            <div className="grid grid-cols-2 h-full gap-1.5 min-h-[220px]">
                              <img className="w-full h-full object-cover" alt={biz.name} src={images[0]} loading="lazy" />
                              <img className="w-full h-full object-cover" alt={biz.name} src={images[1]} loading="lazy" />
                            </div>
                          ) : (
                            <div className="h-full min-h-[220px]">
                              <img 
                                className="w-full h-full object-cover" 
                                alt={biz.name} 
                                src={images[0] || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80"} 
                                loading="lazy"
                              />
                            </div>
                          )}
                        </div>

                        {/* Text Details Area */}
                        <div className="w-full md:w-3/5 p-6 flex flex-col justify-between gap-6">
                          <div>
                            <div className="flex justify-between items-start gap-2">
                              <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
                                <Link href={`/biz/${biz.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-sm">
                                  {biz.name}
                                </Link>
                              </h3>
                              <div className="flex items-center text-amber-500 shrink-0 font-bold text-sm">
                                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                <span className="ml-1">{biz.likes_count || 0}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 mb-4 flex-wrap text-xs font-semibold text-slate-500">
                              <span className="pulse-online"></span>
                              <span className="text-emerald-600 font-bold">Нээлттэй</span>
                              <span className="text-slate-300 mx-1">•</span>
                              <span className="line-clamp-1">{biz.address || "Сайншанд хот"}</span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              <span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] text-slate-600 font-bold uppercase tracking-wider">
                                {getShortCategoryName(biz.categories?.name)}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                            <div className="flex items-center gap-2 text-slate-700 text-xs font-bold">
                              <span className="material-symbols-outlined text-indigo-500">call</span>
                              <span>{biz.phone || "-"}</span>
                            </div>
                            <Link href={`/biz/${biz.slug}`} className="bg-slate-900 hover:bg-slate-800 text-white px-6 h-11 rounded-xl text-xs font-bold hover:opacity-90 transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">
                              Дэлгэрэнгүй харах
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  } else {
                    return (
                      <article key={biz.id} className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.005)] border border-slate-100 hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-slate-900">
                            <Link href={`/biz/${biz.slug}`} className="hover:text-brand-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-sm">
                              {biz.name}
                            </Link>
                          </h3>
                          <div className="flex items-center gap-2 mb-3 flex-wrap text-xs font-semibold text-slate-500">
                            <span className="w-2.5 h-2.5 bg-slate-200 rounded-full"></span>
                            <span>Бүртгэлтэй</span>
                            <span className="text-slate-300 mx-1">•</span>
                            <span>{biz.address || "Сайншанд хот"}</span>
                          </div>
                          <p className="text-xs font-bold text-indigo-600/80 uppercase tracking-wider">Ангилал: {getShortCategoryName(biz.categories?.name)}</p>
                        </div>
                        
                        <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end">
                          {biz.phone && (
                            <div className="text-right hidden md:block">
                              <p className="text-sm font-bold text-slate-900">{biz.phone}</p>
                              <p className="text-[10px] font-bold text-slate-400 tracking-tight">Утасаар холбогдох</p>
                            </div>
                          )}
                          <Link href={`/biz/${biz.slug}`} className="border border-slate-200 text-slate-700 px-6 h-11 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2">
                            Дэлгэрэнгүй
                          </Link>
                        </div>
                      </article>
                    );
                  }
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f0d0c] border-t border-orange-950/20 w-full py-16 mt-auto text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <Link href="/" className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-orange-600 flex items-center justify-center text-white font-black text-sm">S</span>
              ShandHub
            </Link>
            <p className="mt-4 text-xs font-semibold text-slate-400 leading-relaxed">
              Сайншанд хотын жижиг дунд бизнес эрхлэгчид болон үйлчилгээний газруудыг дэмжих, олон нийтэд таниулах нэгдсэн хөтөч.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">Цэс</h4>
              <Link className="text-slate-400 text-xs font-semibold hover:text-white transition-colors" href="/biz">
                Бүх бизнес
              </Link>
              <Link className="text-slate-400 text-xs font-semibold hover:text-white transition-colors" href="/admin">
                Бизнес нэмэх
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">Холбоо барих</h4>
              <span className="text-slate-400 text-xs font-semibold">Дорноговь, Сайншанд хот</span>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">Сошиал</h4>
              <div className="flex gap-3">
                <a className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-950/20 transition-all shadow-sm" href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <span className="material-symbols-outlined text-[16px]">public</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-orange-950/20 text-center md:text-left">
          <p className="text-[11px] font-bold text-slate-500">
            © {new Date().getFullYear()} ShandHub. Designed for Sainshand Community.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function BizPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold text-slate-400">Уншиж байна...</div>}>
      <BizListContent />
    </Suspense>
  );
}
