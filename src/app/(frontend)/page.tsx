import BlogsSection from "@/components/Home/BlogsSection";
import ComingSoonBlock from "@/components/Home/ComingSoonBlock";
// import ComingSoonBlock from "@/components/Home/ComingSoonBlock";
import HeroCarousel from "@/components/Home/HeroComponent";
import PeriodicalsSection from "@/components/Home/PeriodicalsSection";
import SectionHeading from "@/components/Home/SectionHeading";
// import SectionHeading from "@/components/Home/SectionHeading";
import StatsSection from "@/components/Home/StatsSection";
import { getPayloadData } from "@/lib/payload";

export default async function Home() {
  const blogs = await getPayloadData("blogs?limit=3");
  const periodicals = await getPayloadData("periodicals?limit=3");

  return (
    <div>
      <HeroCarousel />

      <StatsSection />

      <PeriodicalsSection periodicals={periodicals.docs} />
      <BlogsSection blogs={blogs.docs} />

      <section className="py-20 bg-gray-50 text-center">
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
