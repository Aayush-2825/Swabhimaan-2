import React from "react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link"; // <--- import Link
import { CalendarDays, User, Clock, ChevronLeft } from "lucide-react"; // optional icon

export default async function StoriesDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const apiURL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

  const res = await fetch(
    `${apiURL}/api/swabhimaan-stories?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) throw new Error("Failed to fetch blog");
  const data = await res.json();
  if (!data?.docs?.length) return notFound();

  const story = data.docs[0];
  const lexicalValue = story.content;

  if (!lexicalValue) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold">No content</h1>
      </div>
    );
  }

  const estimatedReadTime = Math.max(
    2,
    Math.ceil((story?.contentText?.length || 800) / 250)
  );

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back to all posts */}
        <div className="mb-6">
          <Link
            href="/blogs" // change to your blog listing route
            className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            <ChevronLeft size={16} className="mr-1" />
            Back to all posts
          </Link>
        </div>

        {/* Cover Image */}
        {story.featureImage?.url && (
          <div className="w-full mb-10">
            <Image
              src={story.featureImage.url}
              alt={story.title}
              width={1600}
              height={900}
              className="rounded-2xl shadow-md object-cover"
            />
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white mb-6 leading-tight">
          {story.title}
        </h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mb-10">
          <div className="flex items-center gap-1.5">
            <User size={16} />
            {story.author?.name ?? "Admin"}
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarDays size={16} />
            {new Date(story.publishedAt || story.createdAt).toLocaleDateString()}
          </div>

          <div className="flex items-center gap-1.5">
            <Clock size={16} />
            {estimatedReadTime} min read
          </div>
        </div>

        {/* Tags */}
        {story.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {story.tags.map((t: string) => (
              <span
                key={t}
                className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Rich Text Content */}
        <div className="blog-content">
          <RichText data={story.content} />
        </div>
      </div>
    </div>
  );
}
