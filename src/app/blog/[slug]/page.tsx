import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import CommentForm from "@/components/CommentForm";
import BlogGallery from "@/components/BlogGallery";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.post.update({
    where: { slug },
    data: { viewCount: { increment: 1 } },
    include: {
      comments: {
        where: { isApproved: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!post) notFound();

  const extraImages: string[] = JSON.parse(post.extraImages || "[]").slice(
    0,
    6,
  );

  return (
    <main className="max-w-4xl mx-auto p-8">
     <BlogGallery thumbnail={post.thumbnail} extraImages={extraImages} />
      <h1 className="text-4xl font-bold mb-2 mt-8">{post.title}</h1>
      <div className="flex justify-between text-gray-500 mb-8 border-b pb-4">
        <span>
          🗓 โพสต์เมื่อ:{" "}
          {new Date(post.createdAt).toLocaleDateString("th-TH", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
        <span className="font-semibold text-blue-600">
          👀 ยอดผู้เข้าชม: {post.viewCount} ครั้ง
        </span>
      </div>

      <article className="prose lg:prose-xl mb-12 whitespace-pre-wrap">
        {post.content}
      </article>

      <hr className="my-12" />

      <section>
        <h2 className="text-2xl font-bold mb-6">คอมเมนต์จากผู้อ่าน</h2>

        <div className="space-y-6 mb-12">
          {post.comments.length === 0 && (
            <p className="text-gray-500 italic">
              ยังไม่มีคอมเมนต์ที่ได้รับอนุมัติ
            </p>
          )}
          {post.comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500"
            >
              <p className="font-bold text-blue-800">{comment.senderName}</p>
              <p className="text-gray-700 mt-1">{comment.message}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(comment.createdAt).toLocaleString("th-TH")}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white border p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold mb-4">ร่วมแสดงความคิดเห็น</h3>
          <CommentForm postId={post.id} />
        </div>
      </section>
    </main>
  );
}
