"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Header from "@/components/Header";

const fallbackSchedules = [
  {
    id: "t1",
    transit_type: "train",
    route_name: "Улаанбаатар - Сайншанд",
    schedule_number: "№286",
    departure_time: "09:20:00",
    arrival_time: "17:10:00",
    frequency: "Өдөр бүр",
    price: 18500,
    remarks: "Суудлын вагонтой"
  },
  {
    id: "t2",
    transit_type: "train",
    route_name: "Сайншанд - Улаанбаатар",
    schedule_number: "№285",
    departure_time: "21:00:00",
    arrival_time: "06:00:00",
    frequency: "Өдөр бүр",
    price: 24000,
    remarks: "Купе, Плацкарт вагонтой"
  },
  {
    id: "t3",
    transit_type: "train",
    route_name: "Улаанбаатар - Замын-Үүд (Сайншандаар дайрах)",
    schedule_number: "№34",
    departure_time: "16:50:00",
    arrival_time: "00:15:00",
    frequency: "Өдөр бүр",
    price: 22000,
    remarks: "Хурдан галт тэрэг"
  },
  {
    id: "t4",
    transit_type: "train",
    route_name: "Сайншанд - Замын-Үүд",
    schedule_number: "№686",
    departure_time: "04:30:00",
    arrival_time: "08:20:00",
    frequency: "Өдөр бүр",
    price: 9500,
    remarks: "Нийтийн вагон"
  },
  {
    id: "b1",
    transit_type: "bus",
    route_name: "Улаанбаатар - Сайншанд",
    schedule_number: "Том оврын автобус",
    departure_time: "08:00:00",
    arrival_time: "14:30:00",
    frequency: "Өдөр бүр",
    price: 25000,
    remarks: "Баянзүрх автовокзалаас гарна"
  },
  {
    id: "b2",
    transit_type: "bus",
    route_name: "Сайншанд - Улаанбаатар",
    schedule_number: "Том оврын автобус",
    departure_time: "14:00:00",
    arrival_time: "20:30:00",
    frequency: "Өдөр бүр",
    price: 25000,
    remarks: "Сайншанд автовокзалаас гарна"
  }
];

export default function TransitPage() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"train" | "bus">("train");
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchSchedules = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("transit_schedules")
          .select("*")
          .order("departure_time", { ascending: true });

        if (!error && data && data.length > 0) {
          setSchedules(data);
        } else {
          setSchedules(fallbackSchedules);
        }
      } catch (err) {
        console.warn("DB schedules fetch error, using fallback data", err);
        setSchedules(fallbackSchedules);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    // format HH:MM:SS or HH:MM to HH:MM
    const parts = timeStr.split(":");
    if (parts.length >= 2) {
      return `${parts[0]}:${parts[1]}`;
    }
    return timeStr;
  };

  const filteredSchedules = schedules.filter(
    (item) =>
      item.transit_type === activeTab &&
      (item.route_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.schedule_number &&
          item.schedule_number.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans antialiased selection:bg-[#FF4D00] selection:text-white">
      {/* Navigation Header */}
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full z-10 relative">
        {/* Glow Decor Blobs */}
        <div className="absolute top-[100px] left-[-150px] w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="absolute bottom-[200px] right-[-150px] w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* Page Header Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 mt-4">
          <span className="text-[#FF4D00] font-bold text-xs uppercase tracking-wider">Орон нутгийн тээвэр</span>
          <h1 className="text-3xl sm:text-5xl font-black text-white mt-2 leading-tight">
            Тээврийн Цагийн Хуваарь
          </h1>
          <p className="text-slate-400 text-sm mt-3 font-semibold">
            Сайншанд хотын галт тэрэг болон хот хоорондын автобусны цагийн хуваарийг нэг дороос харах
          </p>
        </div>

        {/* Tab Buttons & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          {/* Tabs */}
          <div className="bg-[#0b1026]/40 p-1.5 rounded-2xl border border-white/5 flex gap-1">
            <button
              onClick={() => setActiveTab("train")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === "train"
                  ? "bg-[#FF4D00] text-white shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">train</span>
              Галт тэрэг
            </button>
            <button
              onClick={() => setActiveTab("bus")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === "bus"
                  ? "bg-[#FF4D00] text-white shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">directions_bus</span>
              Автобус
            </button>
          </div>

          {/* Search bar */}
          <div className="w-full md:w-80 relative bg-[#0b1026]/40 border border-white/5 focus-within:border-[#FF4D00] rounded-2xl px-4 py-3 flex items-center transition duration-300">
            <span className="material-symbols-outlined text-slate-500 mr-2 text-[20px] select-none">search</span>
            <input
              type="text"
              placeholder="Маршрут эсвэл дугаар хайх..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-0 text-xs w-full py-0.5"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-slate-400 hover:text-white cursor-pointer">
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Timetable List */}
        {loading ? (
          <div className="flex items-center justify-center py-24 text-slate-400 font-bold gap-2">
            <span className="pulse-online"></span>
            Цагийн хуваарь уншиж байна...
          </div>
        ) : filteredSchedules.length === 0 ? (
          <div className="text-center py-20 bg-[#0b1026]/20 rounded-3xl border border-white/5 text-slate-400 font-medium">
            📌 Хайлтад тохирох тээврийн цагийн хуваарь олдсонгүй.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredSchedules.map((item) => (
              <div
                key={item.id}
                className="bg-[#0b1026]/30 backdrop-blur-md rounded-3xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* Route Info */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-xl text-[10px] font-black text-slate-400 tracking-wider">
                      {item.schedule_number || "Тээвэр"}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold tracking-tight flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                      Идэвхтэй хуваарь
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#FF4D00] text-[20px]">
                      {item.transit_type === "train" ? "train" : "directions_bus"}
                    </span>
                    {item.route_name}
                  </h3>
                  <div className="text-xs text-slate-400 font-semibold flex items-center gap-3 flex-wrap">
                    <span>Давтамж: <strong className="text-slate-300">{item.frequency || "Өдөр бүр"}</strong></span>
                    {item.remarks && (
                      <>
                        <span className="text-slate-700 font-normal">|</span>
                        <span>Тайлбар: <strong className="text-slate-300">{item.remarks}</strong></span>
                      </>
                    )}
                  </div>
                </div>

                {/* Times Area */}
                <div className="flex items-center gap-6 px-4 md:px-8 border-y md:border-y-0 md:border-x border-white/5 py-4 md:py-0 justify-center">
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Хөдлөх</p>
                    <p className="text-2xl font-black text-white">{formatTime(item.departure_time)}</p>
                  </div>
                  
                  {/* Arrow Indicator */}
                  <div className="flex flex-col items-center justify-center text-slate-600">
                    <span className="material-symbols-outlined text-[20px] translate-y-1">trending_flat</span>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Замд</span>
                  </div>

                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Хүрэх</p>
                    <p className="text-2xl font-black text-white">{formatTime(item.arrival_time)}</p>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                  <div className="text-left md:text-right">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Үнэ (Дундаж)</p>
                    <p className="text-xl font-black text-[#FF4D00]">
                      {item.price ? `${item.price.toLocaleString()}₮` : "Тодорхойгүй"}
                    </p>
                  </div>
                  
                  {item.transit_type === "train" ? (
                    <a
                      href="https://eticket.ubtz.mn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white hover:bg-[#FF4D00] text-slate-900 hover:text-white px-5 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-95 text-center shadow-lg"
                    >
                      Тасалбар авах
                    </a>
                  ) : (
                    <a
                      href="https://tapatrip.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white hover:bg-[#FF4D00] text-slate-900 hover:text-white px-5 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-95 text-center shadow-lg"
                    >
                      Тасалбар авах
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Ad Widget in Transit page */}
        <section className="mt-12 bg-gradient-to-r from-orange-600/20 to-orange-500/5 p-8 rounded-[2rem] border border-orange-500/20 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="absolute right-[-30px] top-[-30px] w-48 h-48 bg-orange-500/10 blur-3xl rounded-full"></div>
          <div className="space-y-2 relative z-10 text-left">
            <h3 className="text-xl font-black text-white leading-tight">Зорчигчдын анхааралд 📢</h3>
            <p className="text-xs font-medium text-slate-300 max-w-xl leading-relaxed">
              Галт тэрэг болон автобусны цагийн хуваарь улирлын байдлаас шалтгаалан өөрчлөгдөх боломжтой тул зорчихоосоо өмнө УБТЗ (1900-1949) болон тээврийн газруудаас лавлаж баталгаажуулна уу.
            </p>
          </div>
          <Link
            href="/"
            className="bg-slate-950 text-white hover:bg-[#FF4D00] px-6 py-3.5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all active:scale-95 shrink-0 shadow-lg relative z-10"
          >
            Нүүр хуудас руу буцах
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f0d0c] border-t border-orange-950/20 w-full py-10 mt-auto text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} ShandHub. Designed for Sainshand Community.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-white transition-colors">Нүүр</Link>
            <Link href="/biz" className="hover:text-white transition-colors">Бизнесүүд</Link>
            <Link href="/transit" className="hover:text-white transition-colors font-bold text-white">Тээвэр</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
