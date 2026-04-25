"use server"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"


export async function createBlogPost(data: {
  title: string;
  content: string;
  slug: string;
  thumbnail: string;
  extraImages: string;
}) {
  await prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      slug: data.slug,
      thumbnail: data.thumbnail,
      extraImages: data.extraImages,
      published: false, 
    },
  });
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function togglePublish(id: number, currentStatus: boolean) {
  await prisma.post.update({
    where: { id },
    data: { published: !currentStatus },
  })
  revalidatePath("/admin")
}


export async function approveComment(id: number) {
  await prisma.comment.update({
    where: { id },
    data: { isApproved: true },
  })
  revalidatePath("/admin")
}


export async function deleteComment(id: number) {
  await prisma.comment.delete({
    where: { id },
  })
  revalidatePath("/admin")
}


export async function updateBlogPost(id: number, data: any) {
  await prisma.post.update({
    where: { id },
    data: {
      title: data.title,
      content: data.content,
      slug: data.slug,
      thumbnail: data.thumbnail,
      extraImages: data.extraImages,
    },
  });
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/blog/${data.slug}`);
}