export const revalidate = 300;

import { cache } from "react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronLeft } from "lucide-react";
import { payload } from "@/lib/payload";

/* ---------------------------------------------
   1️⃣ Cache Payload query
---------------------------------------------- */
const getStory = cache(async (slug: string) => {
  const result = await payload.find({
    collection: "society-stories",
    where: {
      slug: { equals: slug },
      publishedAt: { exists: true },
    },
    limit: 1,
    depth: 2, // enough for images + relations
  });

  return result.docs[0];
});

/* ---------------------------------------------
   2️⃣ Pre-generate all slug pages
---------------------------------------------- */
export async function generateStaticParams() {
  const result = await payload.find({
    collection: "society-stories",
    limit: 100,
    depth: 0, // FAST
    where: {
      publishedAt: { exists: true },
    },
  });

  return result.docs.map((story) => ({
    slug: story.slug,
  }));
}

/* ---------------------------------------------
   3️⃣ Page component
---------------------------------------------- */
export default async function StoriesDetails({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  const blog = await getStory(slug);
  if (!blog) return notFound();

  const featureImageUrl =
    typeof blog.featureImage === "string"
      ? blog.featureImage
      : blog.featureImage?.sizes?.fullscreen?.url ??
        blog.featureImage?.url ??
        "/placeholder.png";

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back */}
        <Link
          href="/knowledge/4society"
          className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6"
        >
          <ChevronLeft size={16} className="mr-1" />
          Back to all posts
        </Link>

        {/* Cover */}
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

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
          {blog.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-10">
          <CalendarDays size={16} />
          {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
        </div>

        {/* Content */}
        <div className="blog-content">
          <RichText data={blog.content} />
        </div>
      </div>
    </div>
  );
}
