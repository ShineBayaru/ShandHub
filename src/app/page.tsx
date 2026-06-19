"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredBiz, setFeaturedBiz] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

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

    const fetchData = async () => {
      // Fetch categories
      const { data: cats } = await supabase.from("categories").select("*").order("name");
      
      // Fetch all businesses for interactive landing page search/filtering
      const { data: biz } = await supabase
        .from("businesses")
        .select("id, name, slug, phone, address, is_premium, likes_count, cover_image, categories(name, slug)")
        .order("is_premium", { ascending: false })
        .order("likes_count", { ascending: false });
        
      if (cats) setCategories(cats);
      if (biz) setFeaturedBiz(biz);
      if (initialLikes.length > 0) setLiked(initialLikes);
    };
    
    fetchData();
  }, []);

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
          bg: "bg-white hover:bg-emerald-600 hover:shadow-md hover:shadow-emerald-600/10 hover:text-white",
          activeBg: "bg-emerald-600 text-white shadow-md shadow-emerald-600/15 border-emerald-600 -translate-y-0.5",
          iconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-emerald-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-emerald-600 group-hover:text-white",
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
          bg: "bg-white hover:bg-teal-600 hover:shadow-md hover:shadow-teal-600/10 hover:text-white",
          activeBg: "bg-teal-600 text-white shadow-md shadow-teal-600/15 border-teal-600 -translate-y-0.5",
          iconBg: "bg-teal-50 text-teal-600 group-hover:bg-white/20 group-hover:text-white",
          activeIconBg: "bg-white/20 text-white",
          border: "border-slate-200/50 hover:border-teal-600",
          text: "text-slate-900 group-hover:text-white",
          activeText: "text-white",
          arrow: "text-teal-600 group-hover:text-white",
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
    if (name.includes("Гоо сайхан")) return "Үсчин, Гоо сайхан";
    if (name.includes("Хүнсний")) return "Хүнс, Супермаркет";
    if (name.includes("Эмнэлэг")) return "Эрүүл мэнд, Эм";
    if (name.includes("Авто")) return "Авто засвар";
    if (name.includes("Боловсрол")) return "Боловсрол, Сургалт";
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
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-100">
      {/* Navigation Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 w-full ${scrolled ? "bg-[#0f0d0c]/95 backdrop-blur-md border-b border-orange-950/20 shadow-lg text-white" : "bg-[#0f0d0c] border-b border-orange-950/10 text-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="h-20 flex items-center justify-between gap-4">
            <div className="flex items-center shrink-0">
              <Link href="/" className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-lg">
                <span className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-black text-lg transition-transform group-hover:rotate-6">S</span>
                <span>Shand<span className="text-white font-black">Hub</span></span>
              </Link>
            </div>
            
            <div className="hidden md:flex gap-6 items-center">
              <Link href="/biz" className="text-sm font-bold text-slate-200 hover:text-white transition-all duration-200 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-md">
                Бизнесүүд
              </Link>
              <a 
                href="#categories" 
                onClick={(e) => { e.preventDefault(); scrollToSection("categories"); }}
                className="text-sm font-bold text-slate-200 hover:text-white transition-all duration-200 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-md"
              >
                Ангилал
              </a>
            </div>

            <div className="hidden md:flex items-center gap-4 justify-end flex-1">
              {/* Header Search - Visually Secondary Capsule */}
              <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-white/10 border border-white/20 rounded-full pl-3.5 pr-2.5 py-1.5 shadow-sm focus-within:border-white/40 focus-within:bg-white/15 transition-all duration-300 w-full max-w-[200px]">
                <span className="material-symbols-outlined text-slate-300 mr-2 text-[18px]">search</span>
                <input 
                  className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs w-full text-white placeholder-slate-300 focus-visible:outline-none py-0.5" 
                  placeholder="Хайх..." 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              
              <div className="flex items-center gap-3 shrink-0">
                <Link href="/admin" className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-5 py-2.5 rounded-full transition-all text-center tracking-tight shadow-md hover:shadow-orange-600/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2">
                  Бизнес нэмэх
                </Link>
                <Link href="/admin" className="text-slate-200 font-bold text-xs md:text-sm hover:text-white transition-colors px-3 py-2 border border-transparent hover:border-slate-800 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2">
                  Нэвтрэх
                </Link>
              </div>
            </div>

            {/* Mobile Actions and Hamburger Toggle */}
            <div className="flex md:hidden items-center gap-2 shrink-0">
              <Link href="/admin" className="text-slate-200 font-bold text-xs hover:text-white transition-colors px-3 py-2 border border-slate-800/40 rounded-full">
                Нэвтрэх
              </Link>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 flex items-center justify-center text-white border border-white/15 rounded-full hover:bg-white/5 active:scale-95 transition-all"
                aria-label="Цэс нээх хаах"
              >
                <span className="material-symbols-outlined text-[22px]">
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0f0d0c] border-b border-orange-950/20 text-white py-6 px-5 flex flex-col gap-4 absolute top-20 left-0 w-full z-40 shadow-2xl animate-fade-in">
            <Link 
              href="/biz" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-slate-200 hover:text-white hover:pl-2 transition-all duration-200 py-2 border-b border-white/5"
            >
              Бизнесүүд
            </Link>
            <a 
              href="#categories" 
              onClick={(e) => { 
                e.preventDefault(); 
                setMobileMenuOpen(false); 
                scrollToSection("categories"); 
              }}
              className="text-base font-bold text-slate-200 hover:text-white hover:pl-2 transition-all duration-200 py-2 border-b border-white/5"
            >
              Ангилал
            </a>
            <Link 
              href="/admin" 
              onClick={() => setMobileMenuOpen(false)}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm py-3 rounded-xl transition-all text-center tracking-tight shadow-md mt-2"
            >
              Бизнес нэмэх
            </Link>
          </div>
        )}
      </header>

      <main className="flex-grow relative overflow-hidden bg-slate-50/50">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[200px] right-[-100px] w-[500px] h-[500px] bg-amber-500/5 blur-[130px] rounded-full pointer-events-none z-0"></div>

        {/* Hero Section - Full Bleed Orange sunset Gradient with Depth */}
        <section className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white pt-10 pb-12 md:pt-14 md:pb-14 overflow-hidden z-10 w-full border-b border-orange-500/30">
          {/* Radial Light Glow for depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16)_0%,transparent_60%)] pointer-events-none z-0"></div>
          {/* Subtle bottom sunset gradient fade overlay */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-orange-950/15 via-transparent to-transparent pointer-events-none z-0"></div>
          {/* Grid Background Pattern inside Hero */}
          <div className="absolute inset-0 grid-background pointer-events-none opacity-20 z-0"></div>
          {/* Glow Decor Blobs */}
          <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-amber-400/25 blur-[130px] rounded-full pointer-events-none z-0"></div>
          <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-orange-400/25 blur-[130px] rounded-full pointer-events-none z-0"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Guide Badge - High Contrast Slate Capsule */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-slate-950 text-white border border-slate-800/80 mb-6 shadow-xl">
              <span className="material-symbols-outlined text-[16px] text-orange-500 flex items-center justify-center" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
              <span>Дорноговь аймгийн нэгдсэн хөтөч</span>
            </span>
            
            {/* Responsive Clamp Title with highlight block */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-5 tracking-[-0.03em] leading-tight md:leading-[1.1] max-w-3xl mx-auto">
              Сайншанд хотын үйлчилгээг <br/>
              <span className="bg-slate-950 text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl inline-block -rotate-1 shadow-lg border border-slate-900 mx-1 mt-3 sm:mt-4 tracking-normal ring-2 ring-orange-500/10 text-xl sm:text-3xl md:text-4xl">
                Ухаалгаар олоорой
              </span>
            </h1>
            
            <p className="text-xs sm:text-sm md:text-[1.05rem] text-white/95 mb-8 max-w-xl mx-auto font-medium leading-relaxed px-2">
              Хамгийн өндөр үнэлгээтэй ресторан, кофе шоп, зочид буудал, гоо сайхан, эмнэлэг болон бүх төрлийн хэрэгцээт үйлчилгээний нэгдсэн талбар.
            </p>
            
            {/* Polished Search Container */}
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto bg-transparent md:bg-white rounded-2xl md:rounded-full p-0 md:p-1.5 shadow-none md:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] border-none md:border md:border-orange-500/10 flex flex-col md:flex-row items-stretch md:items-center w-full focus-within:ring-0 md:focus-within:ring-4 md:focus-within:ring-orange-500/20 md:focus-within:border-orange-500/25 transition-all duration-300 gap-3 md:gap-0">
              <div className="flex items-center gap-2.5 px-4 bg-white md:bg-transparent rounded-2xl md:rounded-none h-13 md:h-auto border border-orange-500/10 md:border-none w-full md:w-[28%] shrink-0 shadow-sm md:shadow-none">
                <span className="material-symbols-outlined text-orange-600 text-[20px] flex items-center justify-center">category</span>
                <div className="flex-1 min-w-0">
                  <select 
                    className="w-full border-none focus:outline-none focus:ring-0 bg-transparent text-sm font-bold text-slate-700 py-1.5 cursor-pointer rounded-lg truncate"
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
              </div>
              
              {/* Divider visible only on desktop */}
              <div className="hidden md:block w-px h-8 bg-slate-200/50 mx-2 shrink-0"></div>
              
              <div className="flex items-center gap-2.5 px-4 bg-white md:bg-transparent rounded-2xl md:rounded-none h-13 md:h-auto border border-orange-500/10 md:border-none flex-grow shadow-sm md:shadow-none">
                <span className="material-symbols-outlined text-slate-400 text-[20px] flex items-center justify-center">store</span>
                <input 
                  className="w-full border-none focus:outline-none focus:ring-0 bg-transparent text-sm text-slate-800 placeholder-slate-400 py-1.5 font-medium" 
                  placeholder="Байгууллагын нэр эсвэл хайх түлхүүр..." 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Хайх утга оруулах"
                />
              </div>
              
              <button 
                type="submit" 
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm px-7 py-3 rounded-2xl md:rounded-full h-13 flex items-center justify-center transition-all shadow-md shadow-orange-600/20 hover:shadow-orange-700/30 hover:scale-[1.01] active:scale-[0.98] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 cursor-pointer w-full md:w-auto shadow-lg"
              >
                Хайх
              </button>
            </form>
 
            {/* Quick Categories Tags - Perfectly Aligned and Balanced */}
            <div className="mt-5 flex items-center justify-start md:justify-center gap-1.5 md:gap-2 text-[11px] font-semibold text-orange-100 max-w-3xl mx-auto w-full px-4 overflow-x-auto md:overflow-visible no-scrollbar pb-1.5 md:pb-0 select-none">
              <span className="flex items-center gap-1 font-bold text-orange-200/90 mr-0.5 shrink-0"><span className="material-symbols-outlined text-[13px]">local_fire_department</span> Шүүх:</span>
              <button 
                type="button" 
                onClick={() => { setSelectedCategory(""); scrollToSection("listings"); }}
                className={`px-3 py-1.5 rounded-full border transition-all cursor-pointer font-bold text-[10px] tracking-wider uppercase shrink-0 ${!selectedCategory ? "bg-white border-white text-orange-600 shadow-sm" : "bg-white/10 hover:bg-white/20 border-white/10 text-white hover:border-white/15"}`}
              >
                Бүгд
              </button>
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={`px-3 py-1.5 rounded-full border transition-all cursor-pointer font-bold text-[10px] tracking-wider uppercase shrink-0 ${selectedCategory === cat.slug ? "bg-white border-white text-orange-600 shadow-sm" : "bg-white/10 hover:bg-white/20 border-white/10 text-white hover:border-white/15"}`}
                >
                  {getShortCategoryName(cat.name)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full bg-gradient-to-b from-orange-500/[0.02] via-white to-slate-50/10 rounded-t-[0.75rem] sm:rounded-t-[1rem] -mt-2 md:-mt-3 pt-5 md:pt-6 pb-10 md:pb-12 z-20 relative">
          {/* Subtle warm glow brand accent behind heading */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-orange-500/[0.03] blur-[80px] rounded-full pointer-events-none z-0"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-2 max-w-xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-50 text-orange-600 border border-orange-100/80 shadow-sm mb-1.5">
                <span className="material-symbols-outlined text-[13px] text-orange-600 flex items-center justify-center" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
                Ажиллах зарчим
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0 tracking-tight">ShandHub хэрхэн ажилладаг вэ?</h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1.5 max-w-md mx-auto font-medium leading-relaxed">Хүссэн үйлчилгээгээ ердөө 3-хан алхмаар хурдан бөгөөд хялбар олоорой.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5.5 md:gap-6.5 relative mt-0">
              {/* Connecting lines for desktop (hidden on mobile) */}
              <div className="hidden md:block absolute top-[38px] left-[15%] right-[15%] h-[2px] border-t border-dashed border-orange-500/15 z-0 pointer-events-none"></div>
              
              {/* Step 1 */}
              <div className="bg-white rounded-3xl p-3.5 sm:p-4.5 border border-slate-200/50 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] relative group hover:-translate-y-1 hover:border-orange-500/25 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.06)] transition-all duration-300 premium-card z-10 flex flex-col justify-between h-full gap-3 min-h-[150px] md:min-h-[165px]">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300">
                      <span className="material-symbols-outlined text-[18px]">search</span>
                    </div>
                    <span className="bg-slate-100 text-slate-500 group-hover:bg-orange-600 group-hover:text-white font-bold text-[9.5px] tracking-wider px-2.5 py-1 rounded-full transition-all duration-300">
                      АЛХАМ 01
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">1. Үйлчилгээ шүүх</h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-semibold">Сайншанд хотын бүх төрлийн үйлчилгээ, байгууллагуудыг ангилал болон хайлтын системээр хурдан шүүж олно.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-3xl p-3.5 sm:p-4.5 border border-slate-200/50 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] relative group hover:-translate-y-1 hover:border-orange-500/25 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.06)] transition-all duration-300 premium-card z-10 flex flex-col justify-between h-full gap-3 min-h-[150px] md:min-h-[165px]">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300">
                      <span className="material-symbols-outlined text-[18px]">info</span>
                    </div>
                    <span className="bg-slate-100 text-slate-500 group-hover:bg-orange-600 group-hover:text-white font-bold text-[9.5px] tracking-wider px-2.5 py-1 rounded-full transition-all duration-300">
                      АЛХАМ 02
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">2. Мэдээлэл авах</h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-semibold">Холбогдох баг байршил, хаяг, ажиллах цагийн мэдээлэл болон бусад хэрэглэгчдийн үнэлгээ зэргийг харж харьцуулна.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-3xl p-3.5 sm:p-4.5 border border-slate-200/50 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] relative group hover:-translate-y-1 hover:border-orange-500/25 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.06)] transition-all duration-300 premium-card z-10 flex flex-col justify-between h-full gap-3 min-h-[150px] md:min-h-[165px]">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300">
                      <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
                    </div>
                    <span className="bg-slate-100 text-slate-500 group-hover:bg-orange-600 group-hover:text-white font-bold text-[9.5px] tracking-wider px-2.5 py-1 rounded-full transition-all duration-300">
                      АЛХАМ 03
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">3. Шууд холбогдох</h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed font-semibold">Байгууллагын холбоо барих утасны дугаар руу шууд залгаж эсвэл байршлын газрын зургаар хайж хэрэгтэй үйлчилгээгээ авна.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories & Stats Section */}
        <section className="pt-3 md:pt-4 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative" id="categories">
          <div className="text-left mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-50 text-orange-600 border border-orange-100/80 shadow-sm mb-3">
              <span className="material-symbols-outlined text-[13px] text-orange-600 flex items-center justify-center" style={{ fontVariationSettings: "'FILL' 1" }}>filter_list</span>
              Шүүлтүүр
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0 tracking-tight">Ангилалаар харах</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 font-medium leading-relaxed">Өөрт хэрэгтэй үйлчилгээг ангиллаар нь сонгоод хурдан олоорой.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {categories.map((cat) => {
              const styles = getCategoryStyles(cat.slug);
              const isSelected = selectedCategory === cat.slug;
              return (
                <button 
                  onClick={() => handleCategoryClick(cat.slug)}
                  key={cat.id} 
                  className={`group relative rounded-3xl p-3.5 flex items-center justify-between border w-full text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 cursor-pointer min-h-[72px] sm:min-h-[80px] ${isSelected ? styles.activeBg : `${styles.border} ${styles.bg}`}`}
                >
                  <div className="flex items-center gap-3 sm:gap-3.5">
                    <div className={`w-11 h-11 sm:w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-3 group-hover:scale-105 shadow-sm shrink-0 ${isSelected ? styles.activeIconBg : styles.iconBg}`}>
                      <span className="material-symbols-outlined text-[22px] sm:text-[24px]">
                        {getCategoryIcon(cat.slug)}
                      </span>
                    </div>
                    <div>
                      <span className={`block font-bold text-xs sm:text-sm tracking-tight transition-colors duration-300 leading-tight ${isSelected ? styles.activeText : styles.text}`}>
                        {getShortCategoryName(cat.name)}
                      </span>
                      <span className={`block text-[10.5px] sm:text-[11px] font-semibold mt-0.5 transition-colors ${isSelected ? "text-white/70" : "text-slate-400 group-hover:text-white/60"}`}>
                        {getCategoryCount(cat.slug)} байгууллага
                      </span>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border shadow-sm shrink-0 ${isSelected ? "bg-white/20 border-transparent text-white" : "bg-slate-50 border-slate-100 text-slate-400 group-hover:bg-white/20 group-hover:border-transparent group-hover:text-white"}`}>
                    <span className="material-symbols-outlined text-[16px] transition-transform duration-300 group-hover:translate-x-0.5">
                      arrow_forward
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic Stats Cards Subsection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 sm:mt-10">
            <div className="bg-white border border-slate-200/50 rounded-3xl p-4 sm:p-5 text-center shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-orange-500/20 hover:shadow-[0_15px_30px_-10px_rgba(249,115,22,0.06)] transition-all duration-300 flex flex-col justify-center items-center premium-card">
              <span className="material-symbols-outlined text-[26px] text-orange-600 mb-1.5">storefront</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">{featuredBiz.length}</span>
              <span className="text-[11px] text-slate-500 font-bold tracking-tight">Бүртгэлтэй байгууллага</span>
            </div>
            <div className="bg-white border border-slate-200/50 rounded-3xl p-4 sm:p-5 text-center shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-orange-500/20 hover:shadow-[0_15px_30px_-10px_rgba(249,115,22,0.06)] transition-all duration-300 flex flex-col justify-center items-center premium-card">
              <span className="material-symbols-outlined text-[26px] text-amber-600 mb-1.5">grid_view</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">{categories.length}</span>
              <span className="text-[11px] text-slate-500 font-bold tracking-tight">Идэвхтэй ангилал</span>
            </div>
            <div className="bg-white border border-slate-200/50 rounded-3xl p-4 sm:p-5 text-center shadow-[0_2px_8px_-3px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-orange-500/20 hover:shadow-[0_15px_30px_-10px_rgba(249,115,22,0.06)] transition-all duration-300 flex flex-col justify-center items-center premium-card">
              <span className="material-symbols-outlined text-[26px] text-rose-600 mb-1.5">favorite</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">
                {featuredBiz.reduce((acc, curr) => acc + (curr.likes_count || 0), 0)}
              </span>
              <span className="text-[11px] text-slate-500 font-bold tracking-tight">Нийт таалагдсан тоо</span>
            </div>
          </div>
        </section>

        {/* Dynamic Marketing Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 z-10 relative">
          <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm flex flex-col lg:flex-row items-center justify-between p-8 lg:p-12 gap-8">
            <div className="absolute right-0 bottom-[-50px] w-96 h-96 bg-indigo-500/5 blur-[90px] rounded-full pointer-events-none"></div>
            
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 mb-3 tracking-wider uppercase">Бүртгэл Нээлттэй</span>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Бизнесийн харагдацаа хэд дахин нэмэгдүүлээрэй</h3>
              <p className="text-sm text-slate-500 mt-2 font-medium">ShandHub хуудсанд өөрийн үйлчилгээгээ байршуулснаар иргэдэд хурдан олох боломжийг олгоно.</p>
            </div>
            <Link href="/admin" className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2">
              Үнэгүй нэмэх
            </Link>
          </div>
        </section>

        {/* Interactive Listings Section */}
        <section id="listings" className="py-16 bg-slate-50/50 border-t border-slate-200/30 z-10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="text-center md:text-left">
                <span className="text-indigo-600 font-bold text-xs uppercase tracking-wider">Бизнесийн хайлт</span>
                <h2 className="text-3xl font-black text-slate-900 mt-1">{listingsTitle}</h2>
              </div>
              <div className="flex items-center gap-4 self-center md:self-end">
                {(selectedCategory || searchQuery) && (
                  <button 
                    onClick={() => { setSelectedCategory(""); setSearchQuery(""); }}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-xl px-4 h-11 flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 cursor-pointer"
                  >
                    Шүүлтүүр цэвэрлэх
                  </button>
                )}
                <Link className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 font-bold text-sm h-11 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 rounded-md" href="/biz">
                  Бүх байгууллагыг харах
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
                </Link>
              </div>
            </div>
            
            {filteredBiz.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 text-slate-400 font-medium">
                Хайлтын илэрц олдсонгүй. Өөр түлхүүр үг эсвэл ангилал сонгоно уу.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBiz.map((biz) => (
                  <div key={biz.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 premium-card glow-border group flex flex-col h-full relative">
                    {/* Badge */}
                    {biz.is_premium && (
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className="bg-slate-900 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase shadow-sm">Premium</span>
                      </div>
                    )}
                    
                    {/* Heart Button */}
                    <button 
                      onClick={(e) => handleLike(e, biz.id)}
                      className="absolute top-4 right-4 bg-white/90 text-brand-primary w-11 h-11 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition shadow-md z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                      aria-label={liked.includes(biz.id) ? "Сонгосон дуртай жагсаалтаас хасах" : "Дуртай жагсаалтад нэмэх"}
                    >
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: liked.includes(biz.id) ? "'FILL' 1" : "'FILL' 0" }}>
                        favorite
                      </span>
                    </button>
                    
                    <Link href={`/biz/${biz.slug}`} className="block aspect-[16/10] relative overflow-hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-t-3xl">
                      {biz.cover_image ? (
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                          alt={biz.name}
                          src={biz.cover_image}
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-slate-900 to-indigo-950 flex flex-col items-center justify-center text-white/50 p-4 gap-2">
                          <span className="material-symbols-outlined text-[36px] text-indigo-400/80">
                            {getCategoryIcon(biz.categories?.slug)}
                          </span>
                          <span className="text-[11px] font-bold tracking-widest uppercase text-white/40">
                            {getShortCategoryName(biz.categories?.name || "Байгууллага")}
                          </span>
                        </div>
                      )}
                    </Link>
                    
                    <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-primary transition-colors line-clamp-1">
                            <Link href={`/biz/${biz.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-sm">
                              {biz.name}
                            </Link>
                          </h3>
                          <div className="flex items-center gap-1 text-amber-500 shrink-0 font-bold text-sm">
                            <span className="material-symbols-outlined text-md" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span>{biz.likes_count || 0}</span>
                          </div>
                        </div>
                        
                        <div className="mt-4 space-y-2.5">
                          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                            <span className="material-symbols-outlined text-[18px] text-slate-400">location_on</span>
                            <span className="line-clamp-1">{biz.address || "Сайншанд хот"}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="pulse-online"></span>
                            <span className="text-emerald-600 text-xs font-bold tracking-tight">Үйл ажиллагаа хэвийн</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 shrink-0">
                        <Link href={`/biz/${biz.slug}`} className="flex-1 bg-slate-900 hover:bg-slate-800 text-white h-11 rounded-xl text-xs font-bold flex items-center justify-center transition-all tracking-tight text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">
                          Дэлгэрэнгүй харах
                        </Link>
                        {biz.phone && (
                          <a href={`tel:${biz.phone}`} className="w-11 h-11 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2" aria-label="Утас руу залгах">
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
