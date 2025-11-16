import { CalendarDays, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaLeaf, FaFeatherAlt } from "react-icons/fa";

export default async function SwabhimaanStoriesPage() {
  const apiURL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

  const res = await fetch(
    `${apiURL}/api/swabhimaan-stories?limit=50&sort=-publishedAt`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) throw new Error("Failed to fetch blogs");
  const data = await res.json();
  const stories = data.docs;

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
      {/* 🌿 Background Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 right-10 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-gradient-to-br from-violet-200/20 to-purple-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-emerald-100/10 to-teal-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto py-16 px-4 sm:px-6">
        {/* 🪶 Header */}
        <header className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-semibold text-emerald-800 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full border border-emerald-200/50 shadow-sm backdrop-blur-sm">
            <FaLeaf className="w-4 h-4" />
            Real Voices. Real Change.
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-800 to-blue-900 leading-tight mb-6">
            Swabhimaan Stories
          </h1>

          <p className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Real journeys of{" "}
            <span className="font-semibold text-emerald-700">
              transformation, innovation, and resilience
            </span>{" "}
            from tribal communities in Jharkhand — where tradition meets
            technology to build a greener tomorrow.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mt-8" />
        </header>

        {/* 🌱 Stories Grid */}
        <div className="grid md:grid-cols-2 gap-10 relative z-10">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {stories.map((story: any) => {
            const readTime = Math.max(
              2,
              Math.ceil((story?.contentText?.length || 800) / 250)
            );

            return (
              <div
                key={story.id}
                className="flex flex-col bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 group"
              >
                {/* Cover Image */}
                {story.featureImage?.url && (
                  <div className="relative h-52 md:h-60 w-full">
                    <Image
                      src={story.featureImage.url}
                      alt={story.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-2 hover:text-emerald-700 transition-colors">
                    {story.title}
                  </h2>

                  {/* Metadata */}
                  <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <User size={16} /> {story.author?.name ?? "Admin"}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CalendarDays size={16} />{" "}
                      {new Date(
                        story.publishedAt || story.createdAt
                      ).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1.5">{readTime} min read</div>
                  </div>

                  {/* Excerpt */}
                  {story.excerpt && (
                    <p className="text-neutral-700 dark:text-neutral-300 mb-4 line-clamp-3">
                      {story.excerpt}
                    </p>
                  )}

                  {/* Tags */}
                  {story.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {story.tags.map((t: string) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Read More */}
                  <Link
                    href={`/knowledge/stories/${story.slug}`}
                    className="mt-auto inline-block text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 🌟 Outro / CTA */}
        <div className="relative z-10 mt-20 p-10 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-xl text-center">
          <FaFeatherAlt className="mx-auto text-emerald-600 text-4xl mb-4 animate-bounce" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-4">
            Every Story Builds a Movement
          </h2>
          <p className="text-lg text-slate-700 dark:text-neutral-300 leading-relaxed max-w-3xl mx-auto">
            Together, these narratives form the living heartbeat of Swabhimaan — a movement where tribal women lead, innovate, and inspire sustainable change across Jharkhand.
          </p>
        </div>
      </div>
    </main>
  );
}
