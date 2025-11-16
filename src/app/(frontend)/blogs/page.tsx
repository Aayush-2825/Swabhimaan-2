import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, User } from "lucide-react";
import { notFound } from "next/navigation";

export default async function BlogsPage() {
  const apiURL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

  // Fetch all blogs
  const res = await fetch(`${apiURL}/api/blogs?limit=50&sort=-publishedAt`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Failed to fetch blogs");
  const data = await res.json();

  if (!data?.docs?.length) return notFound();

  const blogs = data.docs;

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-10">
          Our Blog
        </h1>

        <div className="grid md:grid-cols-2 gap-10">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {blogs.map((blog: any) => {
            const estimatedReadTime = Math.max(
              2,
              Math.ceil((blog?.contentText?.length || 800) / 250)
            );

            return (
              <div
                key={blog.id}
                className="flex flex-col bg-neutral-50 dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Cover Image */}
                {blog.featureImage?.url && (
                  <div className="relative h-52 md:h-60 w-full">
                    <Image
                      src={blog.featureImage.url}
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-2">
                    {blog.title}
                  </h2>

                  {/* Metadata */}
                  <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <User size={16} />
                      {blog.author?.name ?? "Admin"}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CalendarDays size={16} />
                      {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span>{estimatedReadTime} min read</span>
                    </div>
                  </div>

                  {/* Excerpt */}
                  {blog.excerpt && (
                    <p className="text-neutral-700 dark:text-neutral-300 mb-4 line-clamp-3">
                      {blog.excerpt}
                    </p>
                  )}

                  {/* Tags */}
                  {blog.tags?.length > 0 && (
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
                  )}

                  {/* Read More */}
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="mt-auto inline-block text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
