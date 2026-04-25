"use client";
import { useState } from "react";
export default function ImageManager({ initialData }: { initialData: string }) {
  const [images, setImages] = useState<string[]>(
    JSON.parse(initialData || "[]"),
  );
  
  const addField = () => {
    if (images.length < 6) {
      setImages([...images, ""]);
    }
  };

  const removeField = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const updateField = (index: number, value: string) => {
    const newImages = [...images];
    newImages[index] = value;
    setImages(newImages);
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-semibold text-gray-700">
          รูปภาพเพิ่มเติม (สูงสุด 6 รูป)
        </label>
        <button
          type="button"
          onClick={addField}
          disabled={images.length >= 6}
          className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-100 disabled:opacity-50"
        >
          + เพิ่มช่องใส่รูป
        </button>
      </div>

      <div className="space-y-2">
        {images.map((url, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="url"
              value={url}
              onChange={(e) => updateField(index, e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 border p-2 rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => removeField(index)}
              className="text-red-500 px-3 hover:bg-red-50"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <input
        type="hidden"
        name="extraImages"
        value={JSON.stringify(images.filter((url) => url !== ""))}
      />

      {images.length === 0 && (
        <p className="text-xs text-gray-400 italic">ยังไม่มีรูปภาพเพิ่มเติม</p>
      )}
    </div>
  );
}
