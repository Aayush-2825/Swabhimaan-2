export const revalidate = 300;

import { cache } from "react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, User as UserIcon, ChevronLeft } from "lucide-react";
import { payload } from "@/lib/payload";

/* ----------------------------------
   1️⃣ CACHE PAYLOAD QUERY
----------------------------------- */
const getBlog = cache(async (slug: string) => {
  const result = await payload.find({
    collection: "blogs",
    where: {
      slug: { equals: slug },
      publishedAt: { exists: true },
    },
    limit: 1,
    depth: 2, // avoid deep population
  });

  return result.docs[0];
});

/* ----------------------------------
   2️⃣ STATICALLY GENERATE SLUGS
----------------------------------- */
export async function generateStaticParams() {
  const result = await payload.find({
    collection: "blogs",
    depth: 0, 
    limit: 100,
    where: {
      publishedAt: { exists: true },
    },
  });

  return result.docs.map((blog) => ({
    slug: blog.slug,
  }));
}

/* ----------------------------------
   3️⃣ PAGE COMPONENT
----------------------------------- */
export default async function BlogDetails({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  const blog = await getBlog(slug);
  if (!blog) return notFound();

  const featureImageUrl =
    typeof blog.featureImage === "string"
      ? blog.featureImage
      : blog.featureImage?.sizes?.fullscreen?.url ??
        blog.featureImage?.url;

  const authorName =
    typeof blog.author === "string"
      ? blog.author
      : blog.authorName ?? "Admin";

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href="/blogs"
          className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ChevronLeft size={16} className="mr-1" />
          Back to all posts
        </Link>

        {featureImageUrl && (
          <Image
            src={featureImageUrl}
            alt={blog.title}
            width={1600}
            height={900}
            priority
            className="rounded-2xl shadow-md object-cover mb-10"
          />
        )}

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          {blog.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-neutral-600 mb-10">
          <div className="flex items-center gap-1.5">
            <UserIcon size={16} />
            {authorName}
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarDays size={16} />
            {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
          </div>
        </div>

        {blog.tags?.length ? (
          <div className="flex flex-wrap gap-2 mb-6">
            {blog.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-700"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="blog-content">
          <RichText data={blog.content} />
        </div>
      </div>
    </div>
  );
}
