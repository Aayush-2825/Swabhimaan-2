export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  User as UserIcon,
  ChevronLeft,
} from "lucide-react";
import { payload } from "@/lib/payload"; // your helper

export default async function BlogDetails({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  // Fetch blog from Payload directly
  const result = await payload.find({
    collection: "blogs",
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  });

  const blog = result.docs[0];
  if (!blog) return notFound();

  // Type guards for union types
  const featureImageUrl =
    typeof blog.featureImage === "string"
      ? blog.featureImage
      : blog.featureImage?.url;

  const authorName =
    typeof blog.author === "string"
      ? blog.author
      : (blog.author?.name ?? "Admin");

  if (!blog.content) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold">No content</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back link */}
        <div className="mb-6">
          <Link
            href="/blogs"
            className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            <ChevronLeft size={16} className="mr-1" />
            Back to all posts
          </Link>
        </div>

        {/* Cover Image */}
        {featureImageUrl && (
          <div className="w-full mb-10">
            <Image
              src={featureImageUrl}
              alt={blog.title || "Blog Image"}
              width={1600}
              height={900}
              className="rounded-2xl shadow-md object-cover"
            />
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6 leading-tight">
          {blog.title}
        </h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mb-10">
          <div className="flex items-center gap-1.5">
            <UserIcon size={16} />
            {authorName}
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarDays size={16} />
            {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Tags */}
        {blog.tags?.length ? (
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.map((t: string) => (
              <span
                key={t}
                className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}

        {/* Rich Text Content */}
        <div className="blog-content">
          <RichText data={blog.content} />
        </div>
      </div>
    </div>
  );
}
