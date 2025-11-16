import SectionHeading from "./SectionHeading";
import ContentCard from "./ContentCard";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function BlogsSection({ blogs }: { blogs: any[] }) {
  return (
    <section className="py-20 bg-gray-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <SectionHeading
          title="Our"
          highlight="Blogs"
          color="text-orange-600"
        />

        <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-12">
          Insights, experiences, and stories straight from our community.
        </p>

        {blogs.length === 0 ? (
          <div className="bg-white dark:bg-neutral-900 px-4 py-3 inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-neutral-700 shadow-sm">
            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              No Blogs Found
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog) => (
              <ContentCard
                key={blog.id}
                item={blog}
                type="blogs"
                showReadTime={true}
                showTags={true}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
