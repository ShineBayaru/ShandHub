"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit } from "lucide-react";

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
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Ангилал</h1>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ name: "", slug: "", icon: "" });
            setIsAdding(!isAdding);
          }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus size={20} />
          Шинэ ангилал
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm mb-6 border">
          <h2 className="text-lg font-bold mb-4">{editingId ? "Ангилал засах" : "Ангилал нэмэх"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Icon (Emoji эсвэл нэр)</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded" 
                value={formData.icon}
                onChange={(e) => setFormData({...formData, icon: e.target.value})}
              />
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Icon</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Нэр</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Үйлдэл</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center">Уншиж байна...</td></tr>
            ) : categories.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-4 text-center">Ангилал алга байна</td></tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-xl">{cat.icon}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{cat.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{cat.slug}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(cat)} className="text-blue-600 hover:text-blue-900 ml-4">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(cat.id)} className="text-red-600 hover:text-red-900 ml-4">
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
