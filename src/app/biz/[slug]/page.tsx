"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";

export default function BizDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [biz, setBiz] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchBiz = async () => {
      const { data } = await supabase
        .from("businesses")
        .select("*, categories(name, slug)")
        .eq("slug", slug)
        .single();
        
      if (data) {
        setBiz(data);
        
        // Fetch posts for this business
        const { data: bizPosts } = await supabase
          .from("posts")
          .select("*")
          .eq("business_id", data.id)
          .order("created_at", { ascending: false });
          
        if (bizPosts) setPosts(bizPosts);
      }
      setLoading(false);
    };

    if (slug) fetchBiz();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-slate-100">
        <div className="flex items-center gap-2">
          <span className="pulse-online"></span>
          <span className="font-bold">Уншиж байна...</span>
        </div>
      </div>
    );
  }
  
  if (!biz) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#020617] text-slate-100">
        <h1 className="text-2xl font-bold mb-4">Бизнес олдсонгүй</h1>
        <Link href="/biz" className="text-orange-500 hover:text-orange-400 hover:underline font-bold">Бүх бизнесүүд рүү буцах</Link>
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
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans antialiased selection:bg-[#FF4D00] selection:text-white">
      {/* Navigation Header */}
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:pb-16 flex-grow w-full relative bg-[#020617]">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[10%] left-[-200px] w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="absolute bottom-[20%] right-[-200px] w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-6 text-slate-400 font-caption text-xs font-semibold">
          <Link className="hover:text-orange-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm" href="/">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link className="hover:text-orange-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm" href="/biz">Үйлчилгээнүүд</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-white font-bold">{biz.name}</span>
        </nav>

        {/* Business Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              {biz.is_premium && (
                <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase shadow-sm">
                  PREMIUM
                </span>
              )}
              <span className="flex items-center gap-1 text-orange-500 text-xs font-bold tracking-tight">
                <span className="pulse-online"></span>
                Үйл ажиллагаа хэвийн
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-white flex items-center gap-2.5 tracking-tight">
              {biz.name}
              <span className="material-symbols-outlined text-orange-500 text-[28px] md:text-[34px]" style={{ fontVariationSettings: "'FILL' 1" }} title="Баталгаажсан">verified</span>
            </h1>
            
            <p className="text-slate-400 font-bold text-xs md:text-sm mt-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500 text-[18px]">location_on</span>
              {biz.address || "Сайншанд хот"}
            </p>
          </div>

          <div className="flex gap-3">
            {biz.phone && (
              <a href={`tel:${biz.phone}`} className="flex items-center gap-2 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white px-6 py-3.5 rounded-xl text-xs font-bold shadow-lg transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2" aria-label="Утас руу залгах">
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
              className="flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Бизнесийн хаяг хуулах"
            >
              <span className="material-symbols-outlined text-[20px] text-slate-300">share</span>
            </button>
          </div>
        </div>

        {/* Image Gallery Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[300px] md:h-[480px] mb-8 overflow-hidden shrink-0 border border-white/5 rounded-3xl shadow-2xl bg-[#0b1026]/20">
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
            
            {/* Active Posts (Deals, Jobs, News) */}
            {posts.length > 0 && (
              <section className="bg-[#0b1026]/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
                <h2 className="text-lg font-bold mb-6 flex items-center gap-2.5 text-white tracking-tight">
                  <span className="material-symbols-outlined text-orange-500">campaign</span>
                  Идэвхтэй зар, мэдээлэл
                </h2>
                <div className="space-y-4">
                  {posts.map((post) => (
                    <div key={post.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all">
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest uppercase border ${
                          post.type === 'deal' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
                          post.type === 'job' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' :
                          post.type === 'news' ? 'bg-sky-500/20 text-sky-300 border-sky-500/30' :
                          'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        }`}>
                          {post.type === 'deal' ? 'Хямдрал' :
                           post.type === 'job' ? 'Ажлын зар' :
                           post.type === 'news' ? 'Мэдээлэл' : 'Арга хэмжээ'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {new Date(post.created_at).toLocaleDateString("mn-MN")}
                        </span>
                      </div>
                      <h3 className="font-bold text-md text-white mb-2">{post.title}</h3>
                      <p className="text-xs text-slate-300 font-semibold leading-relaxed whitespace-pre-line">{post.content}</p>
                      
                      {post.expires_at && (
                        <div className="mt-3 flex items-center gap-1.5 text-[10px] text-rose-400 font-bold">
                          <span className="material-symbols-outlined text-sm">alarm</span>
                          Дуусах хугацаа: {new Date(post.expires_at).toLocaleDateString("mn-MN")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Services Widget */}
            <section className="bg-[#0b1026]/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2.5 text-white tracking-tight">
                <span className="material-symbols-outlined text-orange-500">{serviceIcon}</span>
                Үйлчилгээ ба Үнэ
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockServices.map((service, index) => (
                  <div key={index} className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-orange-500/30 transition-colors group">
                    <div className="flex justify-between items-center mb-1.5 flex-wrap gap-1">
                      <span className="font-bold text-white text-sm">{service.name}</span>
                      <span className="text-orange-400 font-bold text-xs">{service.price}</span>
                    </div>
                    <p className="text-slate-400 font-semibold text-[11px] leading-normal">{service.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Description / About */}
            <section className="bg-[#0b1026]/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
              <h2 className="text-lg font-bold mb-4 text-white tracking-tight">Танилцуулга мэдээлэл</h2>
              <p className="text-slate-300 leading-relaxed mb-6 whitespace-pre-line text-sm font-semibold">
                {biz.description || "Байгууллагын танилцуулга мэдээлэл одоогоор оруулаагүй байна."}
              </p>
              
              {/* Feature Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold flex items-center gap-2 text-slate-300 border border-white/5 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-orange-500">wifi</span> Free WiFi
                </span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold flex items-center gap-2 text-slate-300 border border-white/5 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-orange-500">local_parking</span> Зогсоолтой
                </span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold flex items-center gap-2 text-slate-300 border border-white/5 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-orange-500">credit_card</span> Картаар уншина
                </span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold flex items-center gap-2 text-slate-300 border border-white/5 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-orange-500">coffee</span> Хүлээлгийн танхим
                </span>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Card */}
            <section className="bg-[#0b1026]/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#FF4D00]/5 rounded-full blur-3xl"></div>
              <h3 className="text-xs font-black mb-6 relative z-10 uppercase tracking-widest text-slate-400">Холбоо барих</h3>
              
              <div className="space-y-5 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[18px]">call</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold opacity-60 text-slate-400">Утасны дугаар</p>
                    <p className="font-bold text-md text-white">{biz.phone || "-"}</p>
                  </div>
                </div>

                {biz.social_facebook && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px]">public</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold opacity-60 text-slate-400">Facebook хуудас</p>
                      <a href={biz.social_facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-sm hover:underline hover:text-orange-400 break-all text-white">
                        {biz.name} Facebook
                      </a>
                    </div>
                  </div>
                )}

                {biz.social_instagram && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-[18px]">group</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold opacity-60 text-slate-400">Instagram хаяг</p>
                      <a href={biz.social_instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-sm hover:underline hover:text-orange-400 break-all text-white">
                        Instagram
                      </a>
                    </div>
                  </div>
                )}
                
                {biz.phone && (
                  <a href={`tel:${biz.phone}`} className="w-full bg-white hover:bg-orange-500 text-slate-950 hover:text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 mt-6 shadow-sm text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2" aria-label="Утсаар ярих">
                    <span className="material-symbols-outlined text-[16px]">call</span>
                    Утсаар ярих
                  </a>
                )}
              </div>
            </section>

            {/* Schedule Card */}
            <section className="bg-[#0b1026]/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
              <h3 className="text-xs font-bold mb-5 flex items-center gap-2 text-white uppercase tracking-widest border-b border-white/5 pb-3">
                <span className="material-symbols-outlined text-orange-500 text-[18px]">schedule</span>
                Ажиллах цаг
              </h3>
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Даваа - Баасан</span>
                  <span className="font-bold text-slate-200">10:00 – 20:00</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Бямба</span>
                  <span className="font-bold text-slate-200">11:00 – 19:00</span>
                </div>
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-400">Ням</span>
                  <span className="text-rose-400 font-bold">Амарна</span>
                </div>
              </div>
            </section>

            {/* Map Section */}
            {biz.location_lat && biz.location_lng ? (
              <section className="bg-[#0b1026]/40 backdrop-blur-md p-2.5 rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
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
                <div className="p-2 font-caption text-slate-400 text-[11px] leading-tight flex items-center gap-1.5 mt-1 font-semibold">
                  <span className="material-symbols-outlined text-orange-500 text-sm">location_on</span>
                  <span>{biz.address || "Дорноговь, Сайншанд хот"}</span>
                </div>
              </section>
            ) : (
              <section className="bg-[#0b1026]/40 backdrop-blur-md p-2.5 rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
                <div className="h-44 bg-white/5 rounded-2xl relative flex items-center justify-center overflow-hidden">
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-orange-500 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                    <span className="bg-white/10 text-white border border-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full font-label-md text-[10px] shadow-sm font-bold tracking-tight">Сайншанд хот</span>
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
        <div className="fixed bottom-6 right-6 bg-slate-950 text-white text-xs font-bold px-5 py-3.5 rounded-2xl shadow-xl z-50 flex items-center gap-2 border border-white/10 transition-all duration-300 animate-bounce">
          <span className="material-symbols-outlined text-orange-500 text-sm">check_circle</span>
          Холбоос амжилттай хуулагдлаа!
        </div>
      )}

      {/* Sticky Mobile CTA */}
      {biz.phone && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#020617]/95 backdrop-blur-lg border-t border-white/5 z-40 md:hidden flex gap-3 shadow-2xl">
          <a 
            href={`tel:${biz.phone}`} 
            className="flex-grow flex items-center justify-center gap-2 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white py-3.5 rounded-xl text-sm font-bold shadow-lg transition-all active:scale-95"
            aria-label="Утас руу залгах"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
            Холбоо барих ({biz.phone})
          </a>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 3000);
            }}
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Хуваалцах"
          >
            <span className="material-symbols-outlined text-[20px]">share</span>
          </button>
        </div>
      )}
    </div>
  );
}
