import { prisma } from "@/lib/db";
import {
  togglePublish,
  approveComment,
  deleteComment,
} from "@/app/actions/admin";
import Link from "next/link";

export default async function AdminPage() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  const pendingComments = await prisma.comment.findMany({
    where: { isApproved: false },
    include: { post: true },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">จัดการ Blog</h2>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Link
            href="/admin/new"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 shadow-sm"
          >
            + เขียนบทความใหม่
          </Link>
        </div>
        <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4">หัวข้อ</th>
                <th className="p-4">สถานะ</th>
                <th className="p-4">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-t">
                  <td className="p-4">{post.title}</td>
                  <td className="p-4">
                    {post.published ? (
                      <span className="text-green-600">Published</span>
                    ) : (
                      <span className="text-red-400">Unpublished</span>
                    )}
                  </td>
                  <td className="p-4 flex gap-4">
                    <Link
                      href={`/admin/edit/${post.id}`}
                      className="text-amber-600 hover:underline font-medium"
                    >
                      แก้ไข/Slug
                    </Link>

                    <form
                      action={async () => {
                        "use server";
                        await togglePublish(post.id, post.published);
                      }}
                    >
                      <button className="text-blue-600 hover:underline">
                        {post.published ? "สั่งยกเลิกการโพสต์" : "สั่งโพสต์"}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">คอมเมนต์ที่รอการอนุมัติ</h2>
        <div className="space-y-4">
          {pendingComments.length === 0 && (
            <p className="text-gray-500">ไม่มีคอมเมนต์ค้างค้าง</p>
          )}
          {pendingComments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 border rounded-lg flex justify-between items-center"
            >
              <div>
                <p className="font-bold">
                  {comment.senderName}{" "}
                  <span className="font-normal text-sm text-gray-500">
                    ในโพสต์: {comment.post.title}
                  </span>
                </p>
                <p className="text-gray-700">{comment.message}</p>
              </div>
              <div className="flex gap-2">
                <form
                  action={async () => {
                    "use server";
                    await approveComment(comment.id);
                  }}
                >
                  <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                    Approve
                  </button>
                </form>
                <form
                  action={async () => {
                    "use server";
                    await deleteComment(comment.id);
                  }}
                >
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Reject
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
