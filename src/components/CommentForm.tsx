"use client";
import { useState } from "react";
import { validateThaiAndNumbers } from "@/lib/validations";
import { submitComment } from "@/app/actions/comment";
export default function CommentForm({ postId }: { postId: number }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    const message = formData.get("message") as string;
    if (!validateThaiAndNumbers(message)) {
      setError("ขออภัย: ข้อความต้องเป็นภาษาไทยและตัวเลขเท่านั้น");
      return;
    }

    setIsPending(true);
    try {
      const result = await submitComment(formData);
      if (result.success) {
        alert("ส่งความคิดเห็นสำเร็จ! กรุณารอการอนุมัติจากแอดมิน");
        (document.getElementById("comment-form") as HTMLFormElement).reset();
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการส่งข้อมูล");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form id="comment-form" action={handleSubmit} className="space-y-4">
      <input type="hidden" name="postId" value={postId} />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ชื่อผู้ส่ง
        </label>
        <input
          name="senderName"
          required
          placeholder="ระบุชื่อของคุณ"
          className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ข้อความ{" "}
          <span className="text-xs text-gray-400">
            (ภาษาไทยและตัวเลขเท่านั้น)
          </span>
        </label>
        <textarea
          name="message"
          required
          rows={3}
          placeholder="พิมพ์ข้อความของคุณที่นี่..."
          className="w-full border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={`w-full py-2 px-4 rounded-md text-white font-medium transition ${
          isPending ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isPending ? "กำลังส่ง..." : "ส่งความคิดเห็น"}
      </button>
    </form>
  );
}
