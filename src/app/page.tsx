"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";


const fallbackPosts = [
  {
    id: "mock-1",
    title: "Өдрийн хоолны комбо хямдрал - 15%",
    content: "Ажлын өдрүүдэд 12:00 - 15:00 цагийн хооронд манай бүх комбо хоолнууд 15% хямдарлаа. Шөл + Үндсэн хоол + Салат + Цай өдөр бүр ердөө 12,000₮! Найзууд, хамт олноороо хүрэлцэн ирж үйлчлүүлээрэй.",
    type: "deal",
    created_at: new Date().toISOString(),
    businesses: { name: "Шанд Ази Ресторан", slug: "shand-asia-restaurant" }
  },
  {
    id: "mock-2",
    title: "Зөөгч болон Гал тогооны туслах ажилтан авна",
    content: "Шанд Ази ресторанд тогтвор суурьшилтай ажиллах зөөгч (2 хүн) болон бэлтгэгч тогооч ажилд авна. Өдрийн хоол ресторан хариуцна, унааны мөнгө олгоно, цалин тохиролцно. Утас: 9901-2345",
    type: "job",
    created_at: new Date().toISOString(),
    businesses: { name: "Шанд Ази Ресторан", slug: "shand-asia-restaurant" }
  },
  {
    id: "mock-3",
    title: "Эрүүл мэндэд тустай шинэ Cold Brew кофе худалдаанд гарлаа",
    content: "Бид 18 цагийн турш хүйтэн усанд дусааж бэлтгэсэн, кофейны өндөр агууламжтай боловч ходоод цочроохгүй зөөлөн амттай шинэ Cold Brew кофогоо цэсэндээ нэмлээ. Та ирж сонирхоорой.",
    type: "news",
    created_at: new Date().toISOString(),
    businesses: { name: "Шанд Гранд Кофе Шоп", slug: "shand-grand-coffee" }
  }
];

export default function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredBiz, setFeaturedBiz] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    const savedLikes = localStorage.getItem("shandhub_likes");
    let initialLikes: string[] = [];
    if (savedLikes) {
      initialLikes = JSON.parse(savedLikes);
    }

    const fetchData = async () => {
      // Fetch categories
      const { data: cats } = await supabase.from("categories").select("*").order("name");
      
      // Fetch all businesses for interactive landing page search/filtering
      const { data: biz } = await supabase
        .from("businesses")
        .select("id, name, slug, phone, address, is_premium, likes_count, cover_image, categories(name, slug)")
        .order("is_premium", { ascending: false })
        .order("likes_count", { ascending: false });

      // Fetch latest posts
      const { data: latestPosts } = await supabase
        .from("posts")
        .select("id, title, content, type, image_url, created_at, businesses(name, slug)")
        .order("created_at", { ascending: false })
        .limit(3);
        
      if (cats) setCategories(cats);
      if (biz) setFeaturedBiz(biz);
      
      if (latestPosts && latestPosts.length > 0) {
        setPosts(latestPosts);
      } else {
        setPosts(fallbackPosts);
      }
      
      if (initialLikes.length > 0) setLiked(initialLikes);
    };
    
    fetchData();
  }, []);

  const getPostTypeName = (type: string) => {
    switch (type) {
      case "deal": return "Хямдрал";
      case "job": return "Ажлын зар";
      case "news": return "Мэдээлэл";
      case "event": return "Арга хэмжээ";
      default: return type;
    }
  };

  const getPostTypeStyles = (type: string) => {
    switch (type) {
      case "deal": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "job": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      case "news": return "bg-sky-500/10 text-sky-400 border-sky-500/20";
      case "event": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      default: return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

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
    
    // Refresh featured businesses
    const { data: biz } = await supabase
      .from("businesses")
      .select("id, name, slug, phone, address, is_premium, likes_count, cover_image, categories(name, slug)")
      .order("is_premium", { ascending: false })
      .order("likes_count", { ascending: false });
    if (biz) setFeaturedBiz(biz);
  };

  const scrollToSection = (id: string) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 90; // offset to account for sticky navbar height
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 50);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection("listings");
  };

  const handleCategoryClick = (slug: string) => {
    if (selectedCategory === slug) {
      setSelectedCategory("");
    } else {
      setSelectedCategory(slug);
      scrollToSection("listings");
    }
  };

  const handleDropdownCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug) {
      scrollToSection("listings");
    }
  };

  const getCategoryCount = (slug: string) => {
    return featuredBiz.filter(biz => biz.categories?.slug === slug).length;
  };

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case "restaurants": return "restaurant";
      case "cafes": return "local_cafe";
      case "hotels": return "hotel";
      case "salons": return "content_cut";
      case "shops": return "store";
      case "auto": return "directions_car";
      case "education": return "school";
      case "medical": return "medical_services";
      default: return "category";
    }
  };

  const getCategoryStyles = (slug: string) => {
    switch (slug) {
      case "restaurants":
        return {
          bg: "bg-white hover:bg-rose-600 hover:shadow-md hover:shadow-rose-600/10 hover:text-white",
          activeBg: "bg-rose-600 text-white shadow-md shadow-rose-600/15 border-rose-600 -translate-y-0.5",
          iconBg: "bg-rose-50 text-rose-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-rose-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-rose-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "cafes":
        return {
          bg: "bg-white hover:bg-amber-600 hover:shadow-md hover:shadow-amber-600/10 hover:text-white",
          activeBg: "bg-amber-600 text-white shadow-md shadow-amber-600/15 border-amber-600 -translate-y-0.5",
          iconBg: "bg-amber-50 text-amber-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-amber-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-amber-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "hotels":
        return {
          bg: "bg-white hover:bg-indigo-600 hover:shadow-md hover:shadow-indigo-600/10 hover:text-white",
          activeBg: "bg-indigo-600 text-white shadow-md shadow-indigo-600/15 border-indigo-600 -translate-y-0.5",
          iconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-indigo-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-indigo-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "salons":
        return {
          bg: "bg-white hover:bg-purple-600 hover:shadow-md hover:shadow-purple-600/10 hover:text-white",
          activeBg: "bg-purple-600 text-white shadow-md shadow-purple-600/15 border-purple-600 -translate-y-0.5",
          iconBg: "bg-purple-50 text-purple-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-purple-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-purple-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "shops":
        return {
          bg: "bg-white hover:bg-[#FF4D00] hover:shadow-md hover:shadow-[#FF4D00]/10 hover:text-white",
          activeBg: "bg-[#FF4D00] text-white shadow-md shadow-[#FF4D00]/15 border-[#FF4D00] -translate-y-0.5",
          iconBg: "bg-orange-50 text-[#FF4D00] group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-[#FF4D00]",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-[#FF4D00] group-hover:text-white",
          activeArrow: "text-white"
        };
      case "auto":
        return {
          bg: "bg-white hover:bg-sky-600 hover:shadow-md hover:shadow-sky-600/10 hover:text-white",
          activeBg: "bg-sky-600 text-white shadow-md shadow-sky-600/15 border-sky-600 -translate-y-0.5",
          iconBg: "bg-sky-50 text-sky-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-sky-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-sky-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "education":
        return {
          bg: "bg-white hover:bg-violet-600 hover:shadow-md hover:shadow-violet-600/10 hover:text-white",
          activeBg: "bg-violet-600 text-white shadow-md shadow-violet-600/15 border-violet-600 -translate-y-0.5",
          iconBg: "bg-violet-50 text-violet-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-violet-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-violet-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      case "medical":
        return {
          bg: "bg-white hover:bg-blue-600 hover:shadow-md hover:shadow-blue-600/10 hover:text-white",
          activeBg: "bg-blue-600 text-white shadow-md shadow-blue-600/15 border-blue-600 -translate-y-0.5",
          iconBg: "bg-blue-50 text-blue-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-blue-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-blue-600 group-hover:text-white",
          activeArrow: "text-white"
        };
      default:
        return {
          bg: "bg-white hover:bg-slate-900 hover:shadow-md hover:shadow-slate-900/10 hover:text-white",
          activeBg: "bg-slate-950 text-white shadow-md shadow-slate-950/15 border-slate-950 -translate-y-0.5",
          iconBg: "bg-slate-50 text-slate-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-slate-900",
          text: "text-slate-955 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-slate-600 group-hover:text-white",
          activeArrow: "text-white"
        };
    }
  };

  const getShortCategoryName = (name: string) => {
    if (!name) return "";
    if (name.includes("Гоо сайхан")) return "Үсчин, Гоо сайхан";
    if (name.includes("Хүнсний")) return "Хүнс, Супермаркет";
    if (name.includes("Эмнэлэг")) return "Эрүүл мэнд, Эм";
    if (name.includes("Авто")) return "Авто засвар";
    if (name.includes("Боловсрол") || name.includes("Сургалт") || name.includes("Сургууль")) return "Сургууль, Курс";
    if (name.includes("Зочид буудал")) return "Зочид буудал";
    if (name.includes("Ресторан") || name.includes("Хоол")) return "Хоол, Ресторан";
    if (name.includes("Кофе") || name.includes("Кафе")) return "Кофе шоп, Паб";
    return name;
  };

  // Perform client-side filtering for high-end landing page responsiveness
  const filteredBiz = featuredBiz.filter(biz => {
    const matchesCategory = !selectedCategory || biz.categories?.slug === selectedCategory;
    const matchesSearch = !searchQuery || 
      biz.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (biz.address && biz.address.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const activeCategoryObj = categories.find(c => c.slug === selectedCategory);
  const listingsTitle = activeCategoryObj ? `Ангилал: ${getShortCategoryName(activeCategoryObj.name)}` : "Онцлох байгууллагууд";

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans antialiased selection:bg-[#FF4D00] selection:text-white">
      {/* Navigation Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearch}
      />

      <main className="flex-grow relative overflow-hidden bg-[#020617]">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[200px] right-[-100px] w-[500px] h-[500px] bg-amber-500/5 blur-[130px] rounded-full pointer-events-none z-0"></div>

        {/* Bold Hero Section */}
        <section className="relative min-h-[75vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-[#020617] pt-16 pb-20 px-4 md:px-8 z-10 w-full">
          {/* Background Decorations */}
          <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-orange-600/30 to-transparent blur-[140px] -z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-600/15 blur-[120px] -z-10 pointer-events-none"></div>
          {/* Soft back-glow for text contrast */}
          <div className="absolute top-[20%] left-[50%] -translate-x-[50%] w-[350px] h-[350px] bg-orange-500/10 blur-[90px] rounded-full pointer-events-none z-0"></div>
          {/* Fade transition to Listings section */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/30 to-transparent pointer-events-none z-0"></div>
          
          <div className="max-w-4xl mx-auto w-full relative z-10 text-center flex flex-col items-center justify-center">
            <div className="space-y-10 lg:space-y-12 w-full flex flex-col items-center">
              <div className="space-y-6 flex flex-col items-center">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter">
                  Сайншанд <br />
                  <span className="bg-gradient-to-r from-[#ff6b00] to-[#ffc107] bg-clip-text text-transparent">хотын үйлчилгээг</span> <br />
                  нэг дороос.
                </h1>
                <p className="text-slate-400 text-base sm:text-lg md:text-xl font-medium max-w-2xl leading-relaxed mx-auto">
                  Сайншанд хотын бүх бизнес, төрийн болон хувийн үйлчилгээг хамгийн хурднаар, ухаалгаар олох шинэ үеийн платформ.
                </p>
              </div>

              {/* Overlapping Search Component */}
              <div className="relative z-20 w-full max-w-2xl">
                <div className="glass-light p-3 rounded-[2.5rem] orange-glow transition-all duration-300 hover:shadow-[0_0_50px_-5px_rgba(255,107,0,0.55)] focus-within:shadow-[0_0_50px_-5px_rgba(255,107,0,0.55)]">
                  <form onSubmit={handleSearch} className="bg-white rounded-[2rem] p-2 flex flex-col md:flex-row items-center gap-2 text-left">
                    <div className="flex items-center w-full md:w-1/3 px-6 py-4 border-b md:border-b-0 md:border-r border-slate-100">
                      <span className="material-symbols-outlined text-orange-600 mr-3 text-[20px] select-none">layers</span>
                      <select 
                        className="w-full border-none focus:outline-none focus:ring-0 text-slate-900 font-bold text-sm bg-transparent appearance-none cursor-pointer"
                        value={selectedCategory}
                        onChange={(e) => handleDropdownCategoryChange(e.target.value)}
                        aria-label="Ангилал сонгох"
                      >
                        <option value="" className="text-slate-800">Бүх ангилал</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.slug} className="text-slate-800">{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="flex items-center w-full md:w-2/3 px-6 py-4">
                      <span className="material-symbols-outlined text-slate-400 mr-3 text-[20px] select-none">search</span>
                      <input 
                        className="w-full border-none focus:outline-none focus:ring-0 text-slate-900 placeholder-slate-400 font-bold text-sm py-1 bg-transparent" 
                        placeholder="Та юу хайж байна вэ?" 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Хайх утга оруулах"
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full md:w-auto bg-slate-950 hover:bg-[#FF4D00] text-white font-black px-12 py-5 rounded-[1.5rem] transition-all transform hover:scale-[1.02] active:scale-95 shadow-2xl uppercase text-xs tracking-widest cursor-pointer shrink-0"
                    >
                      Хайх
                    </button>
                  </form>
                </div>
              </div>

              {/* Popular Categories Row */}
              <div className="space-y-4 flex flex-col items-center">
                <h4 className="text-slate-400 font-black text-xs uppercase tracking-widest flex items-center gap-3">
                  <span className="w-8 h-px bg-slate-850"></span> Түгээмэл хайлтууд
                </h4>
                <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl">
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat.slug)}
                        className={`group flex items-center gap-1.5 h-[28px] px-[10px] rounded-full border border-white/[0.28] text-[10.5px] font-bold transition-all duration-300 shrink-0 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none cursor-pointer ${
                          isSelected
                            ? "bg-white text-[#101828]"
                            : "bg-white/[0.18] text-white hover:bg-white hover:text-[#101828]"
                        }`}
                      >
                        {cat.icon ? (
                          <span className="text-[13px]">{cat.icon}</span>
                        ) : (
                          <span className={`material-symbols-outlined text-[13px] transition-colors duration-300 ${
                            isSelected 
                              ? "text-[#FF4D00]" 
                              : "text-white group-hover:text-[#FF4D00]"
                          }`}>
                            {getCategoryIcon(cat.slug)}
                          </span>
                        )}
                        <span>{getShortCategoryName(cat.name)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Posts Section */}
        <section className="py-16 bg-[#060b18]/60 relative z-10 w-full border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-wider">Шинэ мэдээлэл</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">Хямдрал, зар & арга хэмжээ</h2>
              <p className="text-slate-400 text-sm mt-3 font-semibold">Сайншанд хотын үйлчилгээний газруудын идэвхтэй зар, ажлын байр, хөнгөлөлтүүд</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div key={post.id} className="bg-[#0b1026]/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between group h-full">
                  <div className="p-6 space-y-4">
                    {/* Badge & Date */}
                    <div className="flex justify-between items-center">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase border ${getPostTypeStyles(post.type)}`}>
                        {getPostTypeName(post.type)}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">
                        {new Date(post.created_at).toLocaleDateString("mn-MN")}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Content Preview */}
                    <p className="text-slate-400 text-xs font-semibold leading-relaxed line-clamp-3">
                      {post.content}
                    </p>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/5 flex justify-between items-center">
                    {/* Business Name Link */}
                    {post.businesses ? (
                      <Link href={`/biz/${post.businesses.slug}`} className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 transition-colors">
                        <span className="material-symbols-outlined text-[16px] text-orange-500">store</span>
                        {post.businesses.name}
                      </Link>
                    ) : (
                      <span className="text-xs text-slate-500">Системийн зар</span>
                    )}

                    {/* Detail Link */}
                    {post.businesses && (
                      <Link href={`/biz/${post.businesses.slug}`} className="text-[10px] text-orange-500 hover:text-orange-400 font-black uppercase tracking-wider flex items-center gap-1 transition-colors">
                        Харах <span className="material-symbols-outlined text-[12px]">chevron_right</span>
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Listings Section */}
        <section id="listings" className="py-16 bg-[#0a0f1d]/40 border-t border-white/5 z-10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="text-center md:text-left">
                <span className="text-orange-500 font-bold text-xs uppercase tracking-wider">Бизнесийн хайлт</span>
                <h2 className="text-3xl font-black text-white mt-1">{listingsTitle}</h2>
              </div>
              <div className="flex items-center gap-4 self-center md:self-end">
                {(selectedCategory || searchQuery) && (
                  <button 
                    onClick={() => { setSelectedCategory(""); setSearchQuery(""); }}
                    className="text-xs font-bold text-slate-400 hover:text-white bg-white/5 border border-white/10 rounded-xl px-4 h-11 flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
                  >
                    Шүүлтүүр цэвэрлэх
                  </button>
                )}
                <Link className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-400 font-bold text-sm h-11 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 rounded-md" href="/biz">
                  Бүх байгууллагыг харах
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </Link>
              </div>
            </div>
            
            {filteredBiz.length === 0 ? (
              <div className="text-center py-16 bg-[#0b1026]/40 rounded-3xl border border-white/10 text-slate-400 font-medium">
                Хайлтын илэрц олдсонгүй. Өөр түлхүүр үг эсвэл ангилал сонгоно уу.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBiz.map((biz) => (
                  <div key={biz.id} className="bg-[#0b1026]/40 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 premium-card glow-border group flex flex-col h-full relative">
                    {/* Badge */}
                    {biz.is_premium && (
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className="bg-[#FF4D00] text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase shadow-sm">Premium</span>
                      </div>
                    )}
                    
                    {/* Heart Button */}
                    <button 
                      onClick={(e) => handleLike(e, biz.id)}
                      className="absolute top-4 right-4 bg-slate-950/60 backdrop-blur-md text-orange-500 border border-white/10 w-11 h-11 rounded-full flex items-center justify-center hover:bg-slate-900 hover:scale-110 active:scale-95 transition shadow-md z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2"
                      aria-label={liked.includes(biz.id) ? "Сонгосон дуртай жагсаалтаас хасах" : "Дуртай жагсаалтад нэмэх"}
                    >
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: liked.includes(biz.id) ? "'FILL' 1" : "'FILL' 0" }}>
                        favorite
                      </span>
                    </button>
                    
                    <Link href={`/biz/${biz.slug}`} className="block aspect-[16/10] relative overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-t-3xl">
                      {biz.cover_image ? (
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                          alt={biz.name}
                          src={biz.cover_image}
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-[#15151A] to-[#0B1026] flex flex-col items-center justify-center text-white/50 p-4 gap-2">
                          <span className="material-symbols-outlined text-[36px] text-orange-500">
                            {getCategoryIcon(biz.categories?.slug)}
                          </span>
                          <span className="text-[11px] font-bold tracking-widest uppercase text-slate-400">
                            {getShortCategoryName(biz.categories?.name || "Байгууллага")}
                          </span>
                        </div>
                      )}
                    </Link>
                    
                    <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-lg font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-1">
                            <Link href={`/biz/${biz.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm">
                              {biz.name}
                            </Link>
                          </h3>
                          <div className="flex items-center gap-1 text-amber-500 shrink-0 font-bold text-sm">
                            <span className="material-symbols-outlined text-md" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span>{biz.likes_count || 0}</span>
                          </div>
                        </div>
                        
                        <div className="mt-4 space-y-2.5">
                          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold">
                            <span className="material-symbols-outlined text-[18px] text-[#FF4D00]">location_on</span>
                            <span className="line-clamp-1">{biz.address || "Сайншанд хот"}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="pulse-online"></span>
                            <span className="text-orange-500 text-xs font-bold tracking-tight">Үйл ажиллагаа хэвийн</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 shrink-0">
                        <Link href={`/biz/${biz.slug}`} className="flex-1 bg-white hover:bg-orange-600 hover:text-white text-slate-950 h-11 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2">
                          Дэлгэрэнгүй харах
                        </Link>
                        {biz.phone && (
                          <a href={`tel:${biz.phone}`} className="w-11 h-11 border border-white/10 rounded-xl flex items-center justify-center text-slate-350 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2" aria-label="Утас руу залгах">
                            <span className="material-symbols-outlined text-[20px]">call</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-orange-600 py-10 relative overflow-hidden w-full mt-auto">
        {/* Decorative Text Background */}
        <div className="absolute inset-0 flex items-center opacity-10 pointer-events-none select-none">
          <span className="text-[6rem] sm:text-[8rem] md:text-[12rem] font-black text-white whitespace-nowrap -ml-20 italic">
            SHANDHUB DIGITAL PLATFORM
          </span>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="bg-slate-950 p-4 rounded-2xl rotate-3 shadow-lg">
                <span className="material-symbols-outlined text-[32px] text-orange-500 select-none">bolt</span>
              </div>
              <div className="text-left">
                <p className="text-white text-2xl font-black leading-tight">
                  Бизнесээ дижитал болгох <br className="hidden sm:inline" /> цаг боллоо.
                </p>
                <p className="text-orange-200 text-sm font-bold mt-1 uppercase tracking-tighter">
                  Үнэ төлбөргүй бүртгүүлж, хандалтаа нэмэгдүүл.
                </p>
              </div>
            </div>
            
            <Link 
              href="/admin" 
              className="group bg-slate-950 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-slate-950 transition-all flex items-center gap-4 shadow-xl shrink-0"
            >
              Одоо бүртгүүлэх
              <span className="material-symbols-outlined text-[18px] transform group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-widest text-orange-100 gap-4">
            <p>© {new Date().getFullYear()} ShandHub. All rights reserved.</p>
            <div className="flex gap-8">
              <a className="text-white hover:text-slate-950 transition-colors font-bold" href="#">Нууцлалын бодлого</a>
              <a className="text-white hover:text-slate-950 transition-colors font-bold" href="#">Үйлчилгээний нөхцөл</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
