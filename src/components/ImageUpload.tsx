"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

export default function ImageUpload({ label, value, onChange, folder = "general" }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Зөвхөн зурган файл сонгоно уу.");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Зургийн хэмжээ 5MB-аас хэтрэхгүй байх ёстой.");
      return;
    }

    setUploading(true);
    setError(null);

    const fileExt = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const bucketName = "media";

    try {
      // 1. Attempt upload
      let { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(fileName, file, { cacheControl: "3600", upsert: true });

      // 2. If bucket doesn't exist, try creating it and uploading again
      if (uploadError && uploadError.message.includes("Bucket not found")) {
        console.log("Bucket not found, attempting to create...");
        const { error: bucketError } = await supabase.storage.createBucket(bucketName, {
          public: true,
          fileSizeLimit: 5242880, // 5MB
          allowedMimeTypes: ["image/*"]
        });

        if (!bucketError) {
          const { error: retryError } = await supabase.storage
            .from(bucketName)
            .upload(fileName, file, { cacheControl: "3600", upsert: true });
          uploadError = retryError;
        } else {
          throw new Error("Зургийн савыг (bucket) үүсгэж чадсангүй. Та Supabase dashboard-оос 'media' нэртэй public bucket үүсгэнэ үү.");
        }
      }

      if (uploadError) {
        throw uploadError;
      }

      // 3. Get public URL
      const { data: { publicUrl } } = supabase.storage.from(bucketName).getPublicUrl(fileName);
      onChange(publicUrl);

    } catch (err: any) {
      console.error("Upload error details:", err);
      setError(err.message || "Зураг хуулахад алдаа гарлаа.");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    onChange("");
    setError(null);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      
      {value ? (
        <div className="relative inline-block group rounded-xl overflow-hidden border border-gray-200">
          <img 
            src={value} 
            alt="Uploaded image" 
            className="h-32 w-48 object-cover rounded-xl"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-95 hover:bg-red-700 hover:scale-110 transition shadow-md"
            title="Зургийг устгах"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-primary transition duration-200 group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
              {uploading ? (
                <>
                  <Loader2 className="w-8 h-8 mb-2 text-primary animate-spin" />
                  <p className="text-sm text-gray-600">Зургийг хуулж байна...</p>
                </>
              ) : (
                <>
                  <Upload className="w-8 h-8 mb-2 text-gray-400 group-hover:text-primary group-hover:scale-110 transition duration-200" />
                  <p className="text-sm text-gray-600 font-medium mb-1">Файл сонгох</p>
                  <p className="text-xs text-gray-400">PNG, JPG, WEBP (хамгийн ихдээ 5MB)</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept="image/*"
              onChange={handleUpload}
              disabled={uploading}
            />
          </label>
        </div>
      )}

      {error && (
        <p className="text-xs font-medium text-red-500 mt-1 bg-red-50 p-2 rounded-lg border border-red-100">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
