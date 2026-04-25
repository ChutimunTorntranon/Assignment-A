import SearchInput from "@/components/SearchInput";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const pageSize = 10; // แสดงหน้าละ 10 รายการ (ตามโจทย์)
  const currentPage = Number(resolvedSearchParams.page) || 1;
  const searchQuery = resolvedSearchParams.search || "";

  const [blogs, totalCount] = await Promise.all([
    prisma.post.findMany({
      where: {
        published: true,
        title: { contains: searchQuery, mode: "insensitive" },
      },
      take: pageSize, // ดึงมาแค่ 10
      skip: (currentPage - 1) * pageSize, // คำนวณจุดเริ่มต้น
      orderBy: { createdAt: "desc" },
    }),
    prisma.post.count({
      where: {
        published: true,
        title: { contains: searchQuery, mode: "insensitive" },
      },
    }),
  ]);

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">บทความทั้งหมด</h1>
        <p className="text-gray-500">พบ {totalCount} รายการ</p>
      </div>

      {/* Search Bar */}
      <SearchInput placeholder="ค้นหาบทความ..." />

      {/* Blog Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.length === 0 && <p className="col-span-full text-center py-10 text-white">ไม่พบบทความที่ค้นหา</p>}
        {blogs.map((blog) => (
          <Link
            href={`/blog/${blog.slug}`}
            key={blog.id}
            className="group border rounded-lg overflow-hidden hover:shadow-xl transition-shadow bg-white"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={blog.thumbnail}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2 text-black group-hover:text-blue-600 transition-colors line-clamp-1">
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {blog.content}
              </p>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">
                  📅 {new Date(blog.createdAt).toLocaleDateString("th-TH")}
                </span>
                <span className="text-xs font-medium text-blue-500">อ่านต่อ →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination UI - ปรับใหม่ให้ดูสะอาดตา */}
      {totalPages > 1 && (
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="flex items-center gap-1">
            {/* ปุ่มย้อนกลับ */}
            <Link
              href={`?page=${currentPage - 1}&search=${searchQuery}`}
              className={`px-3 py-2 border rounded-md mr-2 ${
                currentPage <= 1 ? "pointer-events-none opacity-30" : "hover:bg-gray-50"
              }`}
            >
              ← ย้อนกลับ
            </Link>

            {/* ปุ่มตัวเลขหน้า */}
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`?page=${p}&search=${searchQuery}`}
                  className={`w-10 h-10 flex items-center justify-center border rounded-md transition ${
                    p === currentPage
                      ? "bg-black text-white border-black"
                      : "bg-white hover:bg-gray-50 text-gray-600"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>

            {/* ปุ่มถัดไป */}
            <Link
              href={`?page=${currentPage + 1}&search=${searchQuery}`}
              className={`px-3 py-2 border rounded-md ml-2 ${
                currentPage >= totalPages ? "pointer-events-none opacity-30" : "hover:bg-gray-50"
              }`}
            >
              ถัดไป →
            </Link>
          </div>
          <p className="text-sm text-gray-500">
            หน้า {currentPage} จากทั้งหมด {totalPages} หน้า
          </p>
        </div>
      )}
    </main>
  );
}