import { FaLeaf, FaRecycle, FaLightbulb, FaHandsHelping } from "react-icons/fa";
// import { BlogDisplay4Society } from "@/components/Blog/BlogDisplay4Society";
import Link from "next/link";
import { CalendarDays, User } from "lucide-react";
import Image from "next/image";

export default async function FourSocietyPage() {
  const apiURL = process.env.NEXT_PUBLIC_PAYLOAD_URL;

  const res = await fetch(
    `${apiURL}/api/society-stories?limit=50&sort=-publishedAt`,
    {
      next: { revalidate: 60 },
    }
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
            Real Voices. Real Systems. Real Change.
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-800 to-blue-900 leading-tight mb-6">
            4Society Stories
          </h1>

          <p className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
            From tamarind clusters to bio-CNG units, bamboo studios to moisture
            analyzers — these are{" "}
            <span className="font-semibold text-emerald-700">
              living blueprints of a new rural economy
            </span>
            , where tribal communities lead, innovate, and thrive.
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
                className="flex flex-col bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Cover Image */}
                {story.featureImage?.url && (
                  <div className="relative h-52 md:h-60 w-full">
                    <Image
                      src={story.featureImage.url}
                      alt={story.title}
                      fill
                      className="object-cover"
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
                    <div className="flex items-center gap-1.5">
                      {readTime} min read
                    </div>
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
                    href={`/knowledge/4society/${story.slug}`}
                    className="mt-auto inline-block text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 🌍 Conclusion */}
        <div className="relative z-10 mt-20 p-8 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-xl">
          <div className="flex justify-center gap-6 text-emerald-600 mb-6">
            <FaRecycle className="text-2xl animate-bounce" />
            <FaLightbulb className="text-2xl animate-pulse" />
            <FaHandsHelping className="text-2xl animate-bounce" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-5">
            The Power of Narrative Is the Power to Redefine Development
          </h2>

          <p className="text-lg text-slate-700 dark:text-neutral-300 leading-relaxed mb-4">
            These stories reveal a fundamental shift:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-4xl mx-auto text-slate-700 dark:text-neutral-300">
            {[
              "From extraction to generation: Communities creating local value, not waiting for aid.",
              "From passive to active: Farmers, artisans, and youth designing their own futures.",
              "From charity to commerce: Sustainable businesses replacing dependency.",
              "From isolation to integration: Villages connected to research, markets, and innovation.",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="text-emerald-600 mt-1">→</span>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-slate-700 dark:text-neutral-300 italic">
            Every tamarind packet, every bamboo chair, every cubic meter of
            Bio-CNG — is both an act of resilience and a brick in a new economic
            order.
          </p>
        </div>
      </div>
    </main>
  );
}
