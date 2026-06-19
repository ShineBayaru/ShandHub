"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit, X } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";

type Post = {
  id: string;
  title: string;
  type: string;
  content: string;
  businesses: { name: string } | null;
  created_at: string;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("posts")
        .select("id, title, type, content, created_at, businesses(name)")
        .order("created_at", { ascending: false });
        
      if (!error && data) {
        // @ts-expect-error - Supabase type issue with joined tables
        setPosts(data);
      }
      setLoading(false);
    };

    fetchPosts();
  }, []);

  const fetchPostsRef = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("posts")
      .select("id, title, type, content, created_at, businesses(name)")
      .order("created_at", { ascending: false });
      
    if (!error && data) {
      // @ts-expect-error - Supabase type issue with joined tables
      setPosts(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Энэ мэдээллийг устгах уу?")) {
      await supabase.from("posts").delete().eq("id", id);
      fetchPostsRef();
    }
  };

  const getTypeName = (type: string) => {
    switch(type) {
      case 'deal': return 'Хямдрал';
      case 'job': return 'Ажлын зар';
      case 'news': return 'Мэдээ';
      case 'event': return 'Арга хэмжээ';
      default: return type;
    }
  };

  const getTypeStyles = (type: string) => {
    switch(type) {
      case 'deal': return 'bg-rose-50 text-rose-600 border border-rose-100';
      case 'job': return 'bg-indigo-50 text-indigo-600 border border-indigo-100';
      case 'news': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
      case 'event': return 'bg-amber-50 text-amber-600 border border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border border-slate-100';
    }
  };

  const initialFormState = {
    title: "",
    type: "deal",
    content: "",
    business_id: "",
    image_url: "",
    expires_at: ""
  };

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormState);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);

  useEffect(() => {
    const fetchBiz = async () => {
      const { data } = await supabase.from("businesses").select("id, name");
      if (data) setBusinesses(data);
    };
    fetchBiz();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      type: formData.type,
      content: formData.content,
      business_id: formData.business_id || null,
      image_url: formData.image_url || null,
      expires_at: formData.expires_at ? new Date(formData.expires_at).toISOString() : null
    };

    let error;
    if (editingId) {
      const { error: updateError } = await supabase.from("posts").update(payload).eq("id", editingId);
      error = updateError;
    } else {
      const { error: insertError } = await supabase.from("posts").insert([payload]);
      error = insertError;
    }

    if (!error) {
      setIsAdding(false);
      setEditingId(null);
      setFormData(initialFormState);
      fetchPostsRef();
    } else {
      alert("Алдаа гарлаа: " + error.message);
    }
  };

  const handleEdit = async (id: string) => {
    const { data } = await supabase.from("posts").select("*").eq("id", id).single();
    if (data) {
      setEditingId(data.id);
      
      // format datetime-local (YYYY-MM-DDTHH:MM)
      let formattedDate = "";
      if (data.expires_at) {
        const d = new Date(data.expires_at);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const date = String(d.getDate()).padStart(2, '0');
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        formattedDate = `${year}-${month}-${date}T${hours}:${minutes}`;
      }

      setFormData({
        title: data.title,
        type: data.type,
        content: data.content,
        business_id: data.business_id || "",
        image_url: data.image_url || "",
        expires_at: formattedDate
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
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Зар, Мэдээлэл</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-widest">Хямдрал, арга хэмжээ болон зарын менежмент</p>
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
          Зар нэмэх
        </button>
      </div>

      {/* Adding / Editing Form Box */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.015)] space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">{editingId ? "Зар мэдээлэл засах" : "Шинэ зар / мэдээ нэмэх"}</h2>
            <button type="button" onClick={handleCancel} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Гарчиг *</label>
              <input 
                required
                type="text" 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Төрөл *</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 cursor-pointer"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="deal">Хямдрал</option>
                <option value="news">Мэдээ</option>
                <option value="event">Арга хэмжээ</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Бизнес</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 cursor-pointer"
                value={formData.business_id}
                onChange={(e) => setFormData({...formData, business_id: e.target.value})}
              >
                <option value="">Сонгох...</option>
                {businesses.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Дуусах хугацаа</label>
              <input 
                type="datetime-local" 
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 cursor-pointer" 
                value={formData.expires_at}
                onChange={(e) => setFormData({...formData, expires_at: e.target.value})}
              />
            </div>
            <div className="md:col-span-2">
              <ImageUpload 
                label="Нүүр зураг (Cover Image)"
                value={formData.image_url}
                onChange={(url) => setFormData({...formData, image_url: url})}
                folder="posts"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Агуулга *</label>
              <textarea 
                required
                className="w-full bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600/30" 
                rows={4}
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                placeholder="Зарын агуулга мэдээллийг энд бичнэ үү..."
              ></textarea>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex gap-2 justify-end">
            <button type="button" onClick={handleCancel} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 h-11 rounded-xl text-xs font-bold transition">
              Цуцлах
            </button>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 h-11 rounded-xl text-xs font-bold transition shadow-sm">
              {editingId ? "Шинэчлэн хадгалах" : "Зар хадгалах"}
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
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Гарчиг</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Төрөл</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Бизнес</th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Огноо</th>
                <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Уншиж байна...</td></tr>
              ) : posts.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-sm font-semibold text-slate-400">Зар, мэдээлэл байхгүй байна.</td></tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">{post.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs">
                      <span className={`px-3 py-1 rounded-full font-bold text-[9px] uppercase tracking-wider ${getTypeStyles(post.type)}`}>
                        {getTypeName(post.type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-500">{post.businesses?.name || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-400">
                      {new Date(post.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex justify-end gap-2.5">
                        <button onClick={() => handleEdit(post.id)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-indigo-600 hover:bg-indigo-50/50 hover:border-indigo-100 transition shadow-sm" aria-label="Засах">
                          <Edit size={14} />
                        </button>
                        <button onClick={() => handleDelete(post.id)} className="w-9 h-9 rounded-xl border border-slate-100 flex items-center justify-center text-red-600 hover:bg-red-50/50 hover:border-red-100 transition shadow-sm" aria-label="Устгах">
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
