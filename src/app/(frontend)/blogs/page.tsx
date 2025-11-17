export const dynamic = "force-dynamic";
export const revalidate = 0;

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, User as UserIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { payload } from "@/lib/payload";

export default async function BlogsPage() {
  const data = await payload.find({
    collection: "blogs",
    limit: 50,
    sort: "-publishedAt",
  });

  const blogs = data?.docs;
  if (!blogs?.length) return notFound();

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-10">
          Our Blog
        </h1>

        <div className="grid md:grid-cols-2 gap-10">
          {blogs.map((blog) => {
            // Type guards
            const featureImageUrl =
              typeof blog.featureImage === "string"
                ? blog.featureImage
                : blog.featureImage?.url;

            const authorName =
              typeof blog.author === "string"
                ? blog.author
                : (blog.author?.name ?? "Admin");

            return (
              <div
                key={blog.id}
                className="flex flex-col bg-neutral-50 dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {featureImageUrl && (
                  <div className="relative h-52 md:h-60 w-full">
                    <Image
                      src={featureImageUrl}
                      alt={blog.title || "Blog Image"}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-2">
                    {blog.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <UserIcon size={16} />
                      {authorName}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CalendarDays size={16} />
                      {new Date(
                        blog.publishedAt || blog.createdAt
                      ).toLocaleDateString()}
                    </div>
                  </div>

                  {blog.summary && (
                    <p className="text-neutral-700 dark:text-neutral-300 mb-4 line-clamp-3">
                      {blog.summary}
                    </p>
                  )}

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

                  {blog.slug && (
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="mt-auto inline-block text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      Read more →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
