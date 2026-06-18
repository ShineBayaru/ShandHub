"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit } from "lucide-react";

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

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: "", type: "deal", content: "", business_id: "" });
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
      business_id: formData.business_id || null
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
      setFormData({ title: "", type: "deal", content: "", business_id: "" });
      fetchPostsRef();
    } else {
      alert("Алдаа гарлаа: " + error.message);
    }
  };

  const handleEdit = async (id: string) => {
    const { data } = await supabase.from("posts").select("*").eq("id", id).single();
    if (data) {
      setEditingId(data.id);
      setFormData({
        title: data.title,
        type: data.type,
        content: data.content,
        business_id: data.business_id || ""
      });
      setIsAdding(true);
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ title: "", type: "deal", content: "", business_id: "" });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Зар, Мэдээ</h1>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ title: "", type: "deal", content: "", business_id: "" });
            setIsAdding(!isAdding);
          }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus size={20} />
          Зар нэмэх
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm mb-6 border">
          <h2 className="text-lg font-bold mb-4">{editingId ? "Зар засах" : "Зар нэмэх"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Гарчиг</label>
              <input 
                required
                type="text" 
                className="w-full border p-2 rounded" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Төрөл</label>
              <select 
                className="w-full border p-2 rounded"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="deal">Хямдрал</option>
                <option value="job">Ажлын зар</option>
                <option value="news">Мэдээ</option>
                <option value="event">Арга хэмжээ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Бизнес</label>
              <select 
                className="w-full border p-2 rounded"
                value={formData.business_id}
                onChange={(e) => setFormData({...formData, business_id: e.target.value})}
              >
                <option value="">Сонгох...</option>
                {businesses.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Агуулга</label>
              <textarea 
                required
                className="w-full border p-2 rounded" 
                rows={3}
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              ></textarea>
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Гарчиг</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Төрөл</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Бизнес</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Огноо</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Үйлдэл</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={5} className="px-6 py-4 text-center">Уншиж байна...</td></tr>
            ) : posts.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-4 text-center">Зар, мэдээлэл байхгүй байна</td></tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{post.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="px-2 py-1 bg-gray-100 rounded text-gray-600">
                      {getTypeName(post.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{post.businesses?.name || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                    {new Date(post.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(post.id)} className="text-blue-600 hover:text-blue-900 ml-4">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-900 ml-4">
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
