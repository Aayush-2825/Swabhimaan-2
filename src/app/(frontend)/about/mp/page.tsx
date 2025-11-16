import { Metadata } from "next";
import { User, Leaf, HandCoins, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About the MP | Shri Bidyut Baran Mahato",
  description:
    "Learn about Shri Bidyut Baran Mahato, MP from Jamshedpur, and his visionary leadership in transforming Dumaria Block into a model of tribal entrepreneurship, women’s empowerment, and green growth.",
};

const visionPoints = [
  {
    icon: HandCoins,
    title: "Tribal Entrepreneurship",
    description:
      "Catalyzing MSME ownership among tribal women through access to capital, technology, and market linkages.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Leaf,
    title: "Green Economic Growth",
    description:
      "Pioneering sustainable models like NTFP clusters, Bio-CNG, and bamboo value chains for eco-conscious prosperity.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: User,
    title: "Women’s Empowerment",
    description:
      "Enabling women to lead enterprises, manage collectives, and drive last-mile welfare delivery.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Target,
    title: "Grassroots Governance",
    description:
      "Driving initiatives like Dharti Aaba Jan Bhagidari Abhiyan for inclusive, community-led development.",
    color: "from-indigo-500 to-purple-600",
  },
];

const nationalSchemes = [
  "PM-JANMAN",
  "Pradhan Mantri Adi Adarsh Gram Yojana",
  "Atmanirbhar Bharat Mission",
  "TRIFED Value Chain Programs",
  "RuTAGe Smart Village Centres",
];

const impactHighlights = [
  "NTFP Clusters",
  "Bio-CNG Integration",
  "Bamboo Value Chains",
  "Tribal Women-Led MSMEs",
  "Dharti Aaba Jan Bhagidari Abhiyan",
  "Smart Village Centres",
  "E-commerce Market Linkages",
  "Green Livelihood Ecosystems",
];

export default function AboutMP() {
  return (
    <div className="min-h-screen max-w-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-violet-100/10 to-pink-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Hero Section */}
          <section className="relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Image */}
              <div className="flex justify-center lg:justify-start">
                <div className="rounded-2xl overflow-hidden border border-slate-200/50 bg-white shadow-sm w-full max-w-md aspect-[4/5] flex-shrink-0">
                  <Image
                    src="/dummy.png"
                    alt="Shri Bidyut Baran Mahato, Hon'ble MP from Jamshedpur"
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                  <User className="size-4" aria-hidden="true" />
                  Member of Parliament
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
                  Shri Bidyut Baran Mahato
                </h1>

                <p className="text-lg text-slate-600 max-w-2xl">
                  Three-term MP from Jamshedpur, Jharkhand, and visionary leader
                  behind Dumaria Block’s transformation into a national model
                  for tribal entrepreneurship, women’s empowerment, and
                  sustainable development.
                </p>
              </div>
            </div>
          </section>

          {/* Background & Leadership */}
          <section className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 text-center">
              Background and Leadership
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200/50 p-6 md:p-8 shadow-lg">
              <p className="text-slate-700 text-lg leading-relaxed mb-4">
                Elected thrice consecutively to the Lok Sabha since 2014, Shri
                Bidyut Baran Mahato brings deep roots in agriculture, social
                service, and public administration to his parliamentary role.
              </p>
              <p className="text-slate-700 text-lg leading-relaxed">
                With a lifelong commitment to East Singhbhum, he champions
                tribal well-being, inclusive development, and targeted welfare
                schemes—ensuring marginalized communities are not just
                beneficiaries, but co-creators of progress.
              </p>
            </div>
          </section>

          {/* Vision Pillars */}
          <section>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Vision for Tribal & Women-Led Development
              </h2>
              <p className="text-slate-600 text-lg max-w-3xl mx-auto">
                A multi-pronged strategy to build self-reliance, dignity, and
                economic agency in Dumaria Block—centered on four interconnected
                pillars.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {visionPoints.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <Card
                    key={idx}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200/40 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                  >
                    <div
                      className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${point.color}`}
                    />
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl bg-gradient-to-r ${point.color} shadow-md flex-shrink-0`}
                        >
                          <Icon
                            className="h-6 w-6 text-white"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800 mb-2">
                            {point.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* National Alignment */}
          <section className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Alignment with National Priorities
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto mt-4" />
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200/50 p-6 md:p-8 shadow-lg">
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Shri Mahato’s work in Dumaria converges seamlessly with India’s
                flagship missions:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nationalSchemes.map((scheme, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"
                      aria-hidden="true"
                    ></span>
                    <span className="text-slate-700 font-medium">{scheme}</span>
                  </li>
                ))}
              </ul>
              <p className="text-slate-700 text-lg leading-relaxed mt-6">
                His leadership ensures synergy between central schemes, state
                action, and grassroots NGOs—unlocking capacity building, market
                access, and green innovation at scale.
              </p>
            </div>
          </section>

          {/* Impact & Legacy — Marquee */}
          <section className="relative">
            <div className="text-center mb-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Impact and Legacy
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mt-4" />
            </div>

            <div className="w-full overflow-hidden">
              <div className="relative bg-white/60 backdrop-blur-sm border-y border-slate-200/50 py-5">
                <Marquee pauseOnHover className="[--duration:40s]">
                  {impactHighlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="mx-4 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 rounded-xl font-medium whitespace-nowrap backdrop-blur-sm"
                    >
                      {item}
                    </div>
                  ))}
                </Marquee>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Closing Vision */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-blue-200/10 to-cyan-300/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6">
            A Legacy of Co-Creation
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto mb-8" />
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto">
            Under Shri Mahato’s stewardship, Dumaria Block is not just
            developing—it is redefining what’s possible for tribal India: a
            future led by women, rooted in sustainability, and powered by
            partnership.
          </p>
        </div>
      </section>
    </div>
  );
}
