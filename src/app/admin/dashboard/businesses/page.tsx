"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit, Star } from "lucide-react";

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

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", slug: "", phone: "", category_id: "" });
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
      category_id: formData.category_id || null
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
      setFormData({ name: "", slug: "", phone: "", category_id: "" });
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
        category_id: data.category_id || ""
      });
      setIsAdding(true);
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: "", slug: "", phone: "", category_id: "" });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Бизнесүүд</h1>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ name: "", slug: "", phone: "", category_id: "" });
            setIsAdding(!isAdding);
          }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus size={20} />
          Бизнес нэмэх
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm mb-6 border">
          <h2 className="text-lg font-bold mb-4">{editingId ? "Бизнес засах" : "Бизнес нэмэх"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Нэр</label>
              <input 
                required
                type="text" 
                className="w-full border p-2 rounded" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value, slug: e.target.value.toLowerCase()})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
              <input 
                required
                type="text" 
                className="w-full border p-2 rounded" 
                value={formData.slug}
                onChange={(e) => setFormData({...formData, slug: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Утас</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ангилал</label>
              <select 
                className="w-full border p-2 rounded"
                value={formData.category_id}
                onChange={(e) => setFormData({...formData, category_id: e.target.value})}
              >
                <option value="">Сонгох...</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded">{editingId ? "Шинэчлэх" : "Хадгалах"}</button>
            <button type="button" onClick={handleCancel} className="bg-gray-200 px-4 py-2 rounded">Цуцлах</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Нэр</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ангилал</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Утас</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Premium</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Үйлдэл</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={5} className="px-6 py-4 text-center">Уншиж байна...</td></tr>
            ) : businesses.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-4 text-center">Бизнес бүртгэгдээгүй байна</td></tr>
            ) : (
              businesses.map((biz) => (
                <tr key={biz.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{biz.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{biz.categories?.name || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{biz.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button 
                      onClick={() => togglePremium(biz.id, biz.is_premium)}
                      className={`p-1 rounded-full ${biz.is_premium ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-500'}`}
                    >
                      <Star fill={biz.is_premium ? "currentColor" : "none"} size={20} />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(biz.id)} className="text-blue-600 hover:text-blue-900 ml-4">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(biz.id)} className="text-red-600 hover:text-red-900 ml-4">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
