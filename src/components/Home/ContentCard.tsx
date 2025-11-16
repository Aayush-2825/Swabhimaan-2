import Image from "next/image";
import Link from "next/link";

interface ContentCardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: any;
  type?: string; // internal link type
  href?: string; // optional external URL
  showExcerpt?: boolean;
  showDate?: boolean;
  showTags?: boolean;
  showReadTime?: boolean;
  className?: string;
}

export default function ContentCard({
  item,
  type,
  href,
  showExcerpt = true,
  showDate = true,
  showTags = false,
  showReadTime = false,
  className = "",
}: ContentCardProps) {
  // Determine the link: external or internal
  const link = href || (type && item?.slug ? `/${type}/${item.slug}` : "#");

  const estimatedReadTime = item?.contentText
    ? Math.max(2, Math.ceil(item.contentText.length / 250))
    : 2;

  return (
    <Link
      href={link}
      target={href ? "_blank" : "_self"}
      className={`block bg-white dark:bg-neutral-900 rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden group ${className}`}
    >
      {/* Feature Image */}
      {item?.featureImage?.url && (
        <div className="relative h-48 w-full">
          <Image
            src={item.featureImage.url}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white line-clamp-2 mb-2">
          {item.title}
        </h3>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 mb-2 text-sm text-gray-500 dark:text-gray-400">
          {showDate && item?.publishedAt && (
            <span>
              {new Date(item.publishedAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          )}

          {showReadTime && (
            <span className="ml-auto bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-200 px-2 py-0.5 rounded-full text-xs font-medium">
              {estimatedReadTime} min read
            </span>
          )}
        </div>

        {/* Excerpt */}
        {showExcerpt && item?.excerpt && (
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-3">
            {item.excerpt}
          </p>
        )}

        {/* Optional tags */}
        {showTags && item?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {item.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Optional PDF / External link badge */}
        {item?.pdf?.url && !href && (
          <span className="mt-4 inline-block bg-orange-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-orange-700 transition">
            Download PDF
          </span>
        )}
      </div>
    </Link>
  );
}
