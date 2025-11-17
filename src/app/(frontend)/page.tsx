export const dynamic = "force-dynamic";
export const revalidate = 0;

import BlogsSection from "@/components/Home/BlogsSection";
import ComingSoonBlock from "@/components/Home/ComingSoonBlock";
import HeroCarousel from "@/components/Home/HeroComponent";
import PeriodicalsSection from "@/components/Home/PeriodicalsSection";
import SectionHeading from "@/components/Home/SectionHeading";
import StatsSection from "@/components/Home/StatsSection";
import {  payload } from "@/lib/payload";

export default async function Home() {
  const blogs = await payload.find({
      collection: "blogs",
      limit: 3,
      sort: "-publishedAt",
    });
  const periodicals = await payload.find({
      collection: "periodicals",
      limit: 3,
      sort: "-publishedAt",
    });

  return (
    <div>
      <HeroCarousel />

      <StatsSection />

      <PeriodicalsSection periodicals={periodicals.docs} />
      <BlogsSection blogs={blogs.docs} />

      <section className="py-20 bg-white text-center">
        <SectionHeading
          title="Swabhimaan"
          highlight="Media"
          color="text-green-600"
        />
        <ComingSoonBlock text="Under Development" />
      </section>

      {/* <section className="py-20 bg-white text-center">
        <SectionHeading
          title="Our"
          highlight="Social Hub"
          color="text-green-600"
        />
        <ComingSoonBlock text="Coming Soon" />
      </section>

     */}
    </div>
  );
}
