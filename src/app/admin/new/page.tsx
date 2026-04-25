import { createBlogPost } from "@/app/actions/admin";
import ImageManager from "@/components/ImageManager";
import { redirect } from "next/navigation";

export default function NewBlogPage() {
  async function handleCreate(formData: FormData) {
    "use server";
    await createBlogPost({
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      slug: formData.get("slug") as string,
      thumbnail: formData.get("thumbnail") as string,
      extraImages: formData.get("extraImages") as string || "[]",
    });
    redirect("/admin");
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg mt-10 rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">เขียนบทความใหม่</h1>
      <form action={handleCreate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">ชื่อ Blog (Title)</label>
          <input name="title" className="w-full border p-2 rounded-md focus:ring-2 focus:ring-blue-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">URL Slug (เช่น my-new-post)</label>
          <input name="slug" className="w-full border p-2 rounded-md bg-blue-50" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">เนื้อหา (Content)</label>
          <textarea name="content" rows={8} className="w-full border p-2 rounded-md" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">รูปปก (Thumbnail URL)</label>
          <input name="thumbnail" className="w-full border p-2 rounded-md" placeholder="https://..." required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">รูปเพิ่มเติม (JSON Array String)</label>
         <ImageManager initialData="[]" />
        </div>
        <div className="flex gap-4 pt-4">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition">
            สร้างบทความ
          </button>
          <a href="/admin" className="bg-gray-100 px-6 py-2 rounded-md text-center">ยกเลิก</a>
        </div>
      </form>
    </div>
  );
}