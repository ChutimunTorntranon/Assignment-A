import { prisma } from "@/lib/db";
import { updateBlogPost } from "@/app/actions/admin";
import { notFound, redirect } from "next/navigation";
import ImageManager from "@/components/ImageManager";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
  });
  if (!post) notFound();

  async function handleUpdate(formData: FormData) {
    "use server";
    await updateBlogPost(Number(id), {
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      slug: formData.get("slug") as string,
      thumbnail: formData.get("thumbnail") as string,
      extraImages: formData.get("extraImages") as string,
    });
    redirect("/admin");
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">แก้ไข Blog: {post.title}</h1>
      <form action={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">ชื่อ Blog (Title)</label>
          <input
            name="title"
            defaultValue={post.title}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">URL Slug</label>
          <input
            name="slug"
            defaultValue={post.slug}
            className="w-full border p-2 rounded"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            *Slug คือส่วนท้ายของ URL เช่น my-new-post
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium">เนื้อหา (Content)</label>
          <textarea
            name="content"
            defaultValue={post.content}
            rows={10}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">
            รูปปก (Thumbnail URL)
          </label>
          <input
            name="thumbnail"
            defaultValue={post.thumbnail}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div className="border-t pt-4">
          <ImageManager initialData={post.extraImages || "[]"} />
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            บันทึกการแก้ไข
          </button>
          <a
            href="/admin"
            className="bg-gray-200 px-6 py-2 rounded text-center"
          >
            ยกเลิก
          </a>
        </div>
      </form>
    </div>
  );
}
