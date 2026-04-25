"use server";

import { prisma } from "@/lib/db";
import { validateThaiAndNumbers } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function submitComment(formData: FormData) {
  const senderName = formData.get("senderName") as string;
  const message = formData.get("message") as string;
  const postId = Number(formData.get("postId"));

  if (!validateThaiAndNumbers(message)) {
    throw new Error("Invalid characters detected");
  }

  await prisma.comment.create({
    data: {
      senderName,
      message,
      postId,
    },
  });

  revalidatePath(`/blog/[slug]`, "page");

  return { success: true };
}