import SectionHeading from "./SectionHeading";
import Link from "next/link";
import Image from "next/image";
import type { Periodical } from "@/payload-types";

interface Props {
  periodicals: Periodical[];
}

export default function PeriodicalsSection({ periodicals }: Props) {
  return (
    <section className="py-20 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <SectionHeading
          title="Swabhimaan"
          highlight="Periodicals"
          color="text-orange-600"
        />

        <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-12">
          Stay updated with our latest publications, insights, and reports.
        </p>

        {periodicals.length === 0 ? (
          <div className="bg-gray-50 dark:bg-neutral-900 px-4 py-3 inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-neutral-700 shadow-sm">
            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              No Periodicals Available
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {periodicals.map((item) => {
              const cover =
                typeof item.coverImage === "object"
                  ? item.coverImage?.sizes?.thumbnail?.url ||
                    item.coverImage?.url
                  : undefined;

              const coverImageUrl = cover || "/dummy.png";

              const pdfUrl =
                typeof item.pdf === "string"
                  ? item.pdf
                  : (item.pdf?.url ?? undefined);

              return (
                <div
                  key={item.id}
                  className="group flex flex-col bg-white dark:bg-neutral-900 rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
                >
                  {/* Cover Image */}
                  <div className="relative h-56 w-full">
                    <Image
                      src={coverImageUrl}
                      alt={item.title ?? "Periodical Cover"}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1 text-left">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white line-clamp-2 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {item.publishedAt
                        ? new Date(item.publishedAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : ""}
                    </p>

                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-5 line-clamp-3">
                      {item.description ||
                        "Swabhimaan official periodical release"}
                    </p>

                    {/* PDF Button */}
                    {pdfUrl && (
                      <Link
                        href={pdfUrl}
                        target="_blank"
                        className="mt-auto inline-block bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition text-center"
                      >
                        View PDF
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
