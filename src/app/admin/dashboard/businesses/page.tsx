"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit, Star, X } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";

type Business = {
  id: string;
  name: string;
  slug: string;
  phone: string;
  is_premium: boolean;
  categories: { name: string } | null;
};

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinesses = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("businesses")
        .select("id, name, slug, phone, is_premium, categories(name)")
        .order("created_at", { ascending: false });
        
      if (!error && data) {
        // @ts-expect-error - Supabase type issue with joined tables
        setBusinesses(data);
      }
      setLoading(false);
    };

    fetchBusinesses();
  }, []);

  const fetchBusinessesRef = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("businesses")
      .select("id, name, slug, phone, is_premium, categories(name)")
      .order("created_at", { ascending: false });
      
    if (!error && data) {
      // @ts-expect-error - Supabase type issue with joined tables
      setBusinesses(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Энэ бизнесийг устгах уу?")) {
      await supabase.from("businesses").delete().eq("id", id);
      fetchBusinessesRef();
    }
  };

  const togglePremium = async (id: string, currentStatus: boolean) => {
    await supabase.from("businesses").update({ is_premium: !currentStatus }).eq("id", id);
    fetchBusinessesRef();
  };

  const initialFormState = {
    name: "",
    slug: "",
    phone: "",
    category_id: "",
    description: "",
    address: "",
    location_lat: "",
    location_lng: "",
    social_facebook: "",
    social_instagram: "",
    cover_image: "",
    gallery_images: ""
  };

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormState);
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);

  useEffect(() => {
    const fetchCats = async () => {
      const { data } = await supabase.from("categories").select("id, name");
      if (data) setCategories(data);
    };
    fetchCats();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      slug: formData.slug.toLowerCase().replace(/\s+/g, '-'),
      phone: formData.phone,
      category_id: formData.category_id || null,
      description: formData.description,
      address: formData.address,
      location_lat: formData.location_lat ? parseFloat(formData.location_lat) : null,
      location_lng: formData.location_lng ? parseFloat(formData.location_lng) : null,
      social_facebook: formData.social_facebook,
      social_instagram: formData.social_instagram,
      cover_image: formData.cover_image,
      gallery_images: formData.gallery_images ? formData.gallery_images.split(",").map(img => img.trim()).filter(Boolean) : []
    };

    let error;
    if (editingId) {
      const { error: updateError } = await supabase.from("businesses").update(payload).eq("id", editingId);
      error = updateError;
    } else {
      const { error: insertError } = await supabase.from("businesses").insert([payload]);
      error = insertError;
    }

    if (!error) {
      setIsAdding(false);
      setEditingId(null);
      setFormData(initialFormState);
      fetchBusinessesRef();
    } else {
      alert("Алдаа гарлаа: " + error.message);
    }
  };

  const handleEdit = async (id: string) => {
    const { data } = await supabase.from("businesses").select("*").eq("id", id).single();
    if (data) {
      setEditingId(data.id);
      setFormData({
        name: data.name,
        slug: data.slug,
        phone: data.phone || "",
        category_id: data.category_id || "",
        description: data.description || "",
        address: data.address || "",
        location_lat: data.location_lat?.toString() || "",
        location_lng: data.location_lng?.toString() || "",
        social_facebook: data.social_facebook || "",
        social_instagram: data.social_instagram || "",
        cover_image: data.cover_image || "",
        gallery_images: data.gallery_images ? data.gallery_images.join(", ") : ""
      });
      setIsAdding(true);
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData(initialFormState);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Бизнесүүд</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-widest">Үйлчилгээ болон байгууллагын менежмент</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData(initialFormState);
            setIsAdding(!isAdding);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 h-11 rounded-xl flex items-center justify-center gap-2 text-xs font-bold shadow-sm transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <Plus size={16} />
          Бизнес нэмэх
        </button>
      </div>

      {/* Adding / Editing Form Box */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">{editingId ? "Бизнес мэдээлэл засах" : "Шинэ бизнес бүртгэх"}</h2>
            <button type="button" onClick={handleCancel} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          
          {/* Section 1: Basic Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-l-2 border-l-indigo-600 pl-2">Үндсэн мэдээлэл</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Нэр *</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Slug (URL) *</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.slug}
                  onChange={(e) => setFormData({...formData, slug: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Утас</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Ангилал</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 cursor-pointer"
                  value={formData.category_id}
                  onChange={(e) => setFormData({...formData, category_id: e.target.value})}
                >
                  <option value="">Сонгох...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Details & Address */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-l-2 border-l-indigo-600 pl-2">Байршил & Танилцуулга</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Танилцуулга</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Байгууллагын үйл ажиллагааны танилцуулга мэдээлэл..."
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Хаяг байршил</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="Сайншанд хот, 2-р баг, 34-р байр..."
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Өргөрөг (Latitude)</label>
                <input 
                  type="number" 
                  step="any"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.location_lat}
                  onChange={(e) => setFormData({...formData, location_lat: e.target.value})}
                  placeholder="44.8912"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Уртраг (Longitude)</label>
                <input 
                  type="number" 
                  step="any"
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.location_lng}
                  onChange={(e) => setFormData({...formData, location_lng: e.target.value})}
                  placeholder="110.1324"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Social & Media URLs */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-l-2 border-l-indigo-600 pl-2">Сошиал & Зургийн цомог</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Facebook хуудас</label>
                <input 
                  type="url" 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.social_facebook}
                  onChange={(e) => setFormData({...formData, social_facebook: e.target.value})}
                  placeholder="https://facebook.com/page"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Instagram хаяг</label>
                <input 
                  type="url" 
                  className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                  value={formData.social_instagram}
                  onChange={(e) => setFormData({...formData, social_instagram: e.target.value})}
                  placeholder="https://instagram.com/username"
                />
              </div>
              <div className="md:col-span-2">
                <ImageUpload 
                  label="Нүүр зураг (Cover Image)"
                  value={formData.cover_image}
                  onChange={(url) => setFormData({...formData, cover_image: url})}
                  folder="covers"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Зургийн цомог</label>
                {formData.gallery_images.split(",").map(img => img.trim()).filter(Boolean).length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
                    {formData.gallery_images.split(",").map(img => img.trim()).filter(Boolean).map((img, idx) => (
                      <div key={idx} className="relative aspect-video border border-slate-100 rounded-xl overflow-hidden group shadow-sm">
                        <img src={img} alt="Gallery thumbnail" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            const arr = formData.gallery_images.split(",").map(s => s.trim()).filter(Boolean);
                            arr.splice(idx, 1);
                            setFormData({...formData, gallery_images: arr.join(", ")});
                          }}
                          className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-90 hover:bg-red-700 hover:scale-105 transition shadow-sm"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <ImageUpload 
                  label="Цомогт зураг нэмэх"
                  value=""
                  onChange={(url) => {
                    if (url) {
                      const arr = formData.gallery_images.split(",").map(s => s.trim()).filter(Boolean);
                      arr.push(url);
                      setFormData({...formData, gallery_images: arr.join(", ")});
                    }
                  }}
                  folder="galleries"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex gap-2 justify-end">
            <button type="button" onClick={handleCancel} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 h-11 rounded-xl text-xs font-bold transition">
              Цуцлах
            </button>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 h-11 rounded-xl text-xs font-bold transition shadow-sm">
              {editingId ? "Шинэчлэн хадгалах" : "Бизнес нэмэх"}
            </button>
          </div>
        </form>
      )}

      {/* Table List View */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/70">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Нэр</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Ангилал</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Утас</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Premium</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Уншиж байна...</td></tr>
              ) : businesses.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Бизнес бүртгэгдээгүй байна.</td></tr>
              ) : (
                businesses.map((biz) => (
                  <tr key={biz.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{biz.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-500">{biz.categories?.name || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-500">{biz.phone || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button 
                        onClick={() => togglePremium(biz.id, biz.is_premium)}
                        className={`p-1 rounded-full transition-colors ${biz.is_premium ? 'text-amber-500' : 'text-slate-200 hover:text-amber-400'}`}
                        aria-label="Онцлох статус өөрчлөх"
                      >
                        <Star fill={biz.is_premium ? "currentColor" : "none"} size={18} />
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-2.5">
                        <button onClick={() => handleEdit(biz.id)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-indigo-600 hover:bg-indigo-50/50 hover:border-indigo-100 transition shadow-sm" aria-label="Засах">
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDelete(biz.id)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-red-600 hover:bg-red-50/50 hover:border-red-100 transition shadow-sm" aria-label="Устгах">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
