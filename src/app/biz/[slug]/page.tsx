"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useParams } from "next/navigation";
import { MapPin, Phone, Star, Share2 } from "lucide-react";

export default function BizDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [biz, setBiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBiz = async () => {
      const { data } = await supabase
        .from("businesses")
        .select("*, categories(name)")
        .eq("slug", slug)
        .single();
        
      if (data) setBiz(data);
      setLoading(false);
    };

    if (slug) fetchBiz();
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Уншиж байна...</div>;
  
  if (!biz) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Бизнес олдсонгүй</h1>
      <Link href="/biz" className="text-primary hover:underline">Буцах</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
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

      {/* Cover Image Placeholder */}
      <div className="h-64 bg-gray-300 w-full relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-medium">Cover Зураг</div>
      </div>

      <main className="container mx-auto px-4 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-bold text-primary bg-blue-50 px-3 py-1 rounded-full">{biz.categories?.name}</span>
                {biz.is_premium && (
                  <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Star size={12} fill="currentColor" /> Premium
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{biz.name}</h1>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-200">
                <Share2 size={18} /> Хуваалцах
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="md:col-span-2 space-y-6">
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3">Танилцуулга</h2>
                <p className="text-gray-700 leading-relaxed">
                  {biz.description || "Танилцуулга мэдээлэл хараахан оруулаагүй байна."}
                </p>
              </section>

              {biz.is_premium && (
                <section>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Зургийн цомог</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                        Зураг {i}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-4">
                <h3 className="font-bold text-gray-900 mb-4">Холбоо барих</h3>
                
                <div className="flex items-start gap-3 text-gray-700">
                  <Phone className="text-gray-400 shrink-0 mt-1" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Утасны дугаар</div>
                    <div className="font-medium text-lg">{biz.phone || "-"}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-gray-700">
                  <MapPin className="text-gray-400 shrink-0 mt-1" size={20} />
                  <div>
                    <div className="text-sm text-gray-500">Хаяг</div>
                    <div className="font-medium">{biz.address || "Сайншанд хот"}</div>
                  </div>
                </div>

                {(biz.social_facebook || biz.social_instagram) && (
                  <div className="pt-4 mt-4 border-t border-gray-200 flex gap-3">
                    {biz.social_facebook && (
                      <a href={biz.social_facebook} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-600 hover:underline">
                        Facebook хуудас
                      </a>
                    )}
                    {biz.social_facebook && biz.social_instagram && <span className="text-gray-300">|</span>}
                    {biz.social_instagram && (
                      <a href={biz.social_instagram} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-pink-600 hover:underline">
                        Instagram
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
