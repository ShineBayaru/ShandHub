"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Briefcase, Building, Calendar } from "lucide-react";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const { data } = await supabase
        .from("posts")
        .select("*, businesses(name, slug)")
        .eq("type", "job")
        .order("created_at", { ascending: false });
        
      if (data) setJobs(data);
      setLoading(false);
    };

    fetchJobs();
  }, []);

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
            <Link href="/jobs" className="text-primary">Ажлын зар</Link>
          </div>
        </div>
      </header>

      <div className="bg-primary text-white py-12 mb-8">
        <div className="container mx-auto px-4 text-center">
          <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Ажлын байрны зарууд</h1>
          <p className="text-blue-100 max-w-xl mx-auto">Сайншанд хотод зарлагдсан нээлттэй ажлын байрны мэдээлэл.</p>
        </div>
      </div>

      <main className="container mx-auto px-4 max-w-4xl">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Уншиж байна...</div>
        ) : jobs.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
            <p className="text-gray-500 text-lg">Одоогоор ажлын зар оруулаагүй байна.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map(job => (
              <div key={job.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-primary transition group">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition mb-2">
                      {job.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                      {job.businesses && (
                        <Link href={`/biz/${job.businesses.slug}`} className="flex items-center gap-1 hover:text-primary">
                          <Building size={16} /> {job.businesses.name}
                        </Link>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar size={16} /> {new Date(job.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-line">{job.content}</p>
                  </div>
                  {job.businesses && (
                    <Link href={`/biz/${job.businesses.slug}`} className="shrink-0 bg-blue-50 text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition text-center">
                      Холбоо барих
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
