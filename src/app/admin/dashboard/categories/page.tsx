"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit, X } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", slug: "", icon: "" });

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("categories").select("*").order("name");
      if (!error && data) setCategories(data);
      setLoading(false);
    };

    fetchCategories();
  }, []);

  const fetchCategoriesRef = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("categories").select("*").order("name");
    if (!error && data) setCategories(data);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      slug: formData.slug.toLowerCase().replace(/\s+/g, '-'),
      icon: formData.icon || null
    };

    let error;
    if (editingId) {
      const { error: updateError } = await supabase.from("categories").update(payload).eq("id", editingId);
      error = updateError;
    } else {
      const { error: insertError } = await supabase.from("categories").insert([payload]);
      error = insertError;
    }

    if (!error) {
      setIsAdding(false);
      setEditingId(null);
      setFormData({ name: "", slug: "", icon: "" });
      fetchCategoriesRef();
    } else {
      alert("Алдаа гарлаа: " + error.message);
    }
  };

  const handleEdit = (cat: Category) => {
    setEditingId(cat.id);
    setFormData({ name: cat.name, slug: cat.slug, icon: cat.icon || "" });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: "", slug: "", icon: "" });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Энэ ангиллыг устгах уу?")) {
      await supabase.from("categories").delete().eq("id", id);
      fetchCategoriesRef();
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Ангилал удирдах</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-widest">Бизнесийн ангиллуудын бүртгэл</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ name: "", slug: "", icon: "" });
            setIsAdding(!isAdding);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 h-11 rounded-xl flex items-center justify-center gap-2 text-xs font-bold shadow-sm transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <Plus size={16} />
          Шинэ ангилал
        </button>
      </div>

      {/* Adding / Editing Form Box */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-4 max-w-3xl animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">{editingId ? "Ангилал засах" : "Ангилал нэмэх"}</h2>
            <button type="button" onClick={handleCancel} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Нэр *</label>
              <input 
                required
                type="text" 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase()})}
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
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Icon (Emoji эсвэл нэр)</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                value={formData.icon}
                onChange={(e) => setFormData({...formData, icon: e.target.value})}
                placeholder="🍽️"
              />
            </div>
          </div>
          
          <div className="pt-2 flex gap-2 justify-end">
            <button type="button" onClick={handleCancel} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 h-10 rounded-xl text-xs font-bold transition">Цуцлах</button>
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-5 h-10 rounded-xl text-xs font-bold transition">{editingId ? "Шинэчлэх" : "Хадгалах"}</button>
          </div>
        </form>
      )}

      {/* Table List View */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/70">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Icon</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Нэр</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Slug</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loading ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Уншиж байна...</td></tr>
              ) : categories.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Ангилал бүртгэгдээгүй байна.</td></tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-xl">{cat.icon}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{cat.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-400">{cat.slug}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-2.5">
                        <button onClick={() => handleEdit(cat)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-indigo-600 hover:bg-indigo-50/50 hover:border-indigo-100 transition shadow-sm" aria-label="Засах">
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDelete(cat.id)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-red-600 hover:bg-red-50/50 hover:border-red-100 transition shadow-sm" aria-label="Устгах">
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
