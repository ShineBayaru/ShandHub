"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BizDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [biz, setBiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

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
    const fetchBiz = async () => {
      const { data } = await supabase
        .from("businesses")
        .select("*, categories(name, slug)")
        .eq("slug", slug)
        .single();
        
      if (data) setBiz(data);
      setLoading(false);
    };

    if (slug) fetchBiz();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-800">
        <div className="flex items-center gap-2">
          <span className="pulse-online"></span>
          <span className="font-bold">Уншиж байна...</span>
        </div>
      </div>
    );
  }
  
  if (!biz) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-800">
        <h1 className="text-2xl font-bold mb-4">Бизнес олдсонгүй</h1>
        <Link href="/biz" className="text-primary hover:underline font-bold">Бүх бизнесүүд рүү буцах</Link>
      </div>
    );
  }

  const getFallbackImages = (slug: string) => {
    switch (slug) {
      case "restaurants":
        return [
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&auto=format&fit=crop&q=80"
        ];
      case "cafes":
        return [
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=500&auto=format&fit=crop&q=80"
        ];
      case "hotels":
        return [
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=500&auto=format&fit=crop&q=80"
        ];
      case "salons":
        return [
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBez7SNtxBdPJ7NHHk0oDUIKbi7sHIJMDQFS7sq_ZgI3Bphy6hIyTcwNjOXNGQORWch4B8Qut2cvft6pwFkIhXHxWwK5X-dd3XHHCQ0uxsraV-KAXYk8h8K7GzCaA2YyWGaxkPFhx_EMgWxTKEieoL0DltRsUVXxGgGAuNUCuKbytADpMqLOVykJ9hd9l6st5OC5AAkqUh_RadCWQjkfhMXkyqcQqAejbwmy9XRSfA3PQxKi74pwjSnl8RZTchOFIgv2O4tfkIpuvk",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuArs-JJOIh1qoWqIk19ZLQK1-_QVyQgJTn_b5gHLgeL9sxTt9SeOfqzm_fYo7nZ_zB1Oo5ym4Zx5kSvmbzJozj-IIm8U4o0oFyuWmYuC3n9-T_7s6KxTLnsQasZAxhgbDkvuDDqH2jVjGPfpa-GAyBRvoViuZJ5gbMFsfhsQQ4VlYA7m-jGCxMq0JwADmnUPNZiPLAGRhV-4563p7El7V0p24bhCOuGl-3lHWcaTyPbJCit8k4727c0kX2JbMtTDY5xwSEmu5RcENg",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBddQnWYbTx92xcbevZ52Hgkf5iW1zAMW62WqH21PIVT58IhfVDToMJTWQkhkbI5Igp0sgSg6u-nypC_qRKlj5coLFhYWZ7yBHJizCja2W5tH-lkdVz_Gx8nDdRkvKwav2aEINTDz3N6SnEJWPKA2sgrVNtiziy2RfMpJhXbSoQfAS0lQ9r-QXRpvFpKNpILWrwuhFioSHfX8YmxmGdAWJvI10ozY7TPrweP7V-FzPW9nmXvpkhMBIX4kR_GdOD5MoX7CLDCB41mrk",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuD495ehOZOx_4DLO2VGKoN2mucIE4ieJ5SJjICiP8LJlxNRQ_JIDvd2bv6v3sBSlC-ZuP0-PKeqfmc2ug2-H-ksJyJEMP1NoloXZPLR8z9Bb766FmAdcIFKNQvC_wFvwkpXStgO273oEVnqGAZtyuS62F1NrkQ69cglCGSaiOsKIwuU1e27oB_qYw2l0EnIf4VXqAwLEHGqgOVzD-e2oo1gx_4bOozDZnN6gQrOFDF_ipRTCVCpIJ7lmJ2oEx8mwT3fChK0rn9lNfs"
        ];
      default:
        return [
          "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&auto=format&fit=crop&q=80",
          "https://images.unsplash.com/photo-1513829096900-ee83fbe07937?w=500&auto=format&fit=crop&q=80"
        ];
    }
  };

  const compileBentoImages = () => {
    const images: string[] = [];
    if (biz.cover_image) {
      images.push(biz.cover_image);
    }
    if (biz.gallery_images && Array.isArray(biz.gallery_images)) {
      biz.gallery_images.forEach((img: string) => {
        if (img && images.length < 5) images.push(img);
      });
    }
    const fallbacks = getFallbackImages(biz.categories?.slug || "default");
    let fallbackIdx = 0;
    while (images.length < 5 && fallbackIdx < fallbacks.length) {
      images.push(fallbacks[fallbackIdx]);
      fallbackIdx++;
    }
    return images;
  };


  const bentoImages = compileBentoImages();

  const getMockServices = (slug: string) => {
    switch (slug) {
      case "salons":
        return [
          { name: "Үс засалт (Haircut)", price: "20,000₮-өөс", desc: "Эрэгтэй, эмэгтэй болон хүүхдийн үс засалт" },
          { name: "Будалт (Makeup)", price: "45,000₮-өөс", desc: "Өдөр тутмын болон гоёлын будалт" },
          { name: "Маникюр (Manicure)", price: "30,000₮-өөс", desc: "Гелин будалт, хумс арчилгаа" },
          { name: "Сормуус (Eyelash)", price: "35,000₮-өөс", desc: "Сормуус суулгалт болон сормуус согсойлгох" }
        ];
      case "restaurants":
      case "cafes":
        return [
          { name: "Үндсэн хоол (Main Dishes)", price: "18,000₮-өөс", desc: "Мэргэжлийн тогоочийн гарын хоолнууд" },
          { name: "Амттан (Dessert)", price: "8,500₮-өөс", desc: "Шинэхэн бэлтгэсэн бялуу, кекс" },
          { name: "Халуун кофе (Hot Coffee)", price: "6,000₮-өөс", desc: "Шинэ хуурсан үрний кофе" },
          { name: "Сэрүүцүүлэх ундаа (Coolers)", price: "5,000₮-өөс", desc: "Гэртээ хийсэн нимбэгний шүүс, цай" }
        ];
      case "hotels":
        return [
          { name: "Стандарт өрөө (Standard Room)", price: "80,000₮", desc: "Нэг болон хоёр ортой тав тухтай өрөө" },
          { name: "Люкс өрөө (Deluxe Room)", price: "150,000₮", desc: "Өвөрмөц, орчин үеийн тансаг өрөө" },
          { name: "Хагас люкс (Semi-Deluxe)", price: "110,000₮", desc: "Ажлын болон амралтын хэрэгцээнд тохиромжтой" },
          { name: "Гэр бүлийн өрөө (Family Suite)", price: "130,000₮", desc: "Том ортой, хүүхдийн нэмэлт зай бүхий өрөө" }
        ];
      case "auto":
        return [
          { name: "Кузов засвар (Body Repair)", price: "50,000₮-өөс", desc: "Бүх төрлийн автомашины сэв засах, будах" },
          { name: "Дугуй засвар (Tire Service)", price: "15,000₮-өөс", desc: "Угсралт, тэнцвэржүүлэлт, нөхөөс хийх" },
          { name: "Амортизатор солих (Suspension)", price: "25,000₮-өөс", desc: "Амортизатор болон пүршний оношилгоо, угсралт" },
          { name: "Тос солих (Oil Change)", price: "20,000₮-өөс", desc: "Хөдөлгүүрийн болон кропны тос солих үйлчилгээ" }
        ];
      default:
        return [
          { name: "Үндсэн үйлчилгээ (Core Service)", price: "15,000₮-өөс", desc: "Байгууллагын үндсэн стандарт үйлчилгээ" },
          { name: "Мэргэжлийн зөвлөгөө (Consultation)", price: "20,000₮-өөс", desc: "Урьдчилсан зөвлөгөө болон төлөвлөгөө гаргах" },
          { name: "Нэмэлт үйлчилгээ (Extra Support)", price: "10,000₮-өөс", desc: "Үйлчлүүлэгчийн хүсэлтээр нэмэлт тохиргоо" }
        ];
    }
  };

  const getServiceIcon = (slug: string) => {
    switch (slug) {
      case "salons": return "content_cut";
      case "restaurants": return "restaurant";
      case "cafes": return "local_cafe";
      case "hotels": return "hotel";
      case "auto": return "construction";
      default: return "shopping_bag";
    }
  };

  const mockServices = getMockServices(biz.categories?.slug || "default");
  const serviceIcon = getServiceIcon(biz.categories?.slug || "default");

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
                <Link href="/biz" className="text-sm font-bold text-slate-300 hover:text-white transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-md">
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 flex-grow w-full relative">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[30%] right-[-200px] w-[500px] h-[500px] bg-violet-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-6 text-slate-400 font-caption text-xs font-semibold">
          <Link className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-sm" href="/">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-sm" href="/biz">Үйлчилгээнүүд</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-slate-800 font-bold">{biz.name}</span>
        </nav>

        {/* Business Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              {biz.is_premium && (
                <span className="bg-slate-900 text-white px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase shadow-sm">
                  PREMIUM
                </span>
              )}
              <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold tracking-tight">
                <span className="pulse-online"></span>
                Үйл ажиллагаа хэвийн
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-slate-900 flex items-center gap-2.5 tracking-tight">
              {biz.name}
              <span className="material-symbols-outlined text-indigo-600 text-[28px] md:text-[34px]" style={{ fontVariationSettings: "'FILL' 1" }} title="Баталгаажсан">verified</span>
            </h1>
            
            <p className="text-slate-500 font-bold text-xs md:text-sm mt-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-indigo-500 text-[18px]">location_on</span>
              {biz.address || "Сайншанд хот"}
            </p>
          </div>

          <div className="flex gap-3">
            {biz.phone && (
              <a href={`tel:${biz.phone}`} className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2" aria-label="Утас руу залгах">
                <span className="material-symbols-outlined text-[18px]">call</span>
                Холбоо барих
              </a>
            )}
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setTimeout(() => setCopied(false), 3000);
              }}
              className="flex items-center justify-center w-12 h-12 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              aria-label="Бизнесийн хаяг хуулах"
            >
              <span className="material-symbols-outlined text-[20px] text-slate-500">share</span>
            </button>
          </div>
        </div>

        {/* Image Gallery Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[300px] md:h-[480px] mb-8 overflow-hidden shrink-0 border border-slate-100 rounded-3xl shadow-sm">
          <div className="md:col-span-2 md:row-span-2 overflow-hidden relative group h-full">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt={biz.name}
              src={bentoImages[0]}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white text-xs font-bold tracking-widest uppercase">Нүүр зураг</span>
            </div>
          </div>
          <div className="overflow-hidden relative group h-full hidden md:block">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Gallery image 2"
              src={bentoImages[1]}
            />
          </div>
          <div className="overflow-hidden relative group h-full hidden md:block">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Gallery image 3"
              src={bentoImages[2]}
            />
          </div>
          <div className="overflow-hidden relative group h-full hidden md:block">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Gallery image 4"
              src={bentoImages[3]}
            />
          </div>
          <div className="overflow-hidden relative group h-full hidden md:block">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Gallery image 5"
              src={bentoImages[4]}
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-xs font-bold flex items-center gap-2 tracking-widest uppercase">
                <span className="material-symbols-outlined text-[18px]">add_a_photo</span>
                Цомог
              </span>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Services Widget */}
            <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.005)]">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2.5 text-slate-900 tracking-tight">
                <span className="material-symbols-outlined text-indigo-600">{serviceIcon}</span>
                Үйлчилгээ ба Үнэ
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockServices.map((service, index) => (
                  <div key={index} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-colors group">
                    <div className="flex justify-between items-center mb-1.5 flex-wrap gap-1">
                      <span className="font-bold text-slate-800 text-sm">{service.name}</span>
                      <span className="text-indigo-600 font-bold text-xs">{service.price}</span>
                    </div>
                    <p className="text-slate-500 font-semibold text-[11px] leading-normal">{service.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Description / About */}
            <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.005)]">
              <h2 className="text-lg font-bold mb-4 text-slate-900 tracking-tight">Танилцуулга мэдээлэл</h2>
              <p className="text-slate-600 leading-relaxed mb-6 whitespace-pre-line text-sm font-semibold">
                {biz.description || "Байгууллагын танилцуулга мэдээлэл одоогоор оруулаагүй байна."}
              </p>
              
              {/* Feature Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-slate-50 rounded-full text-xs font-bold flex items-center gap-2 text-slate-700 border border-slate-100 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-indigo-500">wifi</span> Free WiFi
                </span>
                <span className="px-4 py-2 bg-slate-50 rounded-full text-xs font-bold flex items-center gap-2 text-slate-700 border border-slate-100 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-indigo-500">local_parking</span> Зогсоолтой
                </span>
                <span className="px-4 py-2 bg-slate-50 rounded-full text-xs font-bold flex items-center gap-2 text-slate-700 border border-slate-100 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-indigo-500">credit_card</span> Картаар уншина
                </span>
                <span className="px-4 py-2 bg-slate-50 rounded-full text-xs font-bold flex items-center gap-2 text-slate-700 border border-slate-100 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-indigo-500">coffee</span> Хүлээлгийн танхим
                </span>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Card */}
            <section className="bg-slate-950 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
              <h3 className="text-xs font-black mb-6 relative z-10 uppercase tracking-widest text-slate-400">Холбоо барих</h3>
              
              <div className="space-y-5 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[18px]">call</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold opacity-60">Утасны дугаар</p>
                    <p className="font-bold text-md">{biz.phone || "-"}</p>
                  </div>
                </div>

                {biz.social_facebook && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px]">public</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold opacity-60">Facebook хуудас</p>
                      <a href={biz.social_facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-sm hover:underline hover:text-indigo-400 break-all">
                        {biz.name} Facebook
                      </a>
                    </div>
                  </div>
                )}

                {biz.social_instagram && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px]">group</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold opacity-60">Instagram хаяг</p>
                      <a href={biz.social_instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-sm hover:underline hover:text-indigo-400 break-all">
                        Instagram
                      </a>
                    </div>
                  </div>
                )}
                
                {biz.phone && (
                  <a href={`tel:${biz.phone}`} className="w-full bg-white hover:bg-slate-100 text-slate-900 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 mt-6 shadow-sm text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2" aria-label="Утсаар ярих">
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    Утсаар ярих
                  </a>
                )}
              </div>
            </section>

            {/* Schedule Card */}
            <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.005)]">
              <h3 className="text-xs font-bold mb-5 flex items-center gap-2 text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3">
                <span className="material-symbols-outlined text-indigo-500 text-[18px]">schedule</span>
                Ажиллах цаг
              </h3>
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-500">Даваа - Баасан</span>
                  <span className="font-bold text-slate-800">10:00 – 20:00</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-500">Бямба</span>
                  <span className="font-bold text-slate-800">11:00 – 19:00</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-500">Ням</span>
                  <span className="text-red-500 font-bold">Амарна</span>
                </div>
              </div>
            </section>

            {/* Map Section */}
            {biz.location_lat && biz.location_lng ? (
              <section className="bg-white p-2.5 rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="h-44 rounded-2xl overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight={0}
                    marginWidth={0}
                    title={`Location map of ${biz.name}`}
                    src={`https://maps.google.com/maps?q=${biz.location_lat},${biz.location_lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="border-0 shadow-inner rounded-2xl"
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="p-2 font-caption text-slate-500 text-[11px] leading-tight flex items-center gap-1.5 mt-1 font-semibold">
                  <span className="material-symbols-outlined text-indigo-500 text-sm">location_on</span>
                  <span>{biz.address || "Дорноговь, Сайншанд хот"}</span>
                </div>
              </section>
            ) : (
              <section className="bg-white p-2.5 rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="h-44 bg-slate-100 rounded-2xl relative flex items-center justify-center overflow-hidden">
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-indigo-500 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                    <span className="bg-white/90 px-4 py-1.5 rounded-full font-label-md text-slate-800 text-[10px] shadow-sm font-bold tracking-tight">Сайншанд хот</span>
                  </div>
                </div>
              </section>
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

      {/* Toast Notification */}
      {copied && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white text-xs font-bold px-5 py-3.5 rounded-2xl shadow-xl z-50 flex items-center gap-2 border border-slate-800 transition-all duration-300 animate-bounce">
          <span className="material-symbols-outlined text-emerald-400 text-sm">check_circle</span>
          Холбоос амжилттай хуулагдлаа!
        </div>
      )}
    </div>
  );
}
