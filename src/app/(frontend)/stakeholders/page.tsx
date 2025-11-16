import { Metadata } from "next";
import { Building2, Leaf, Globe, Users, Package, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee";

export const metadata: Metadata = {
  title: "Swabhimaan | Stakeholder Ecosystem & Partnerships",
  description:
    "A collaborative network of government, research, private sector, civil society, and logistics partners driving inclusive rural transformation.",
};

const Stakeholders = () => {
  const stakeholderCategories = [
    {
      id: "government",
      title: "Government & Policy",
      icon: Building2,
      description:
        "Strategic alignment with national missions for rural development, MSME growth, and tribal welfare.",
      partners: [
        "Office of the Principal Scientific Adviser (GoI)",
        "Ministry of MSME",
        "NABARD",
        "SIDBI",
        "KVIC",
        "TRIFED",
      ],
      color: "from-blue-500 to-cyan-600",
    },
    {
      id: "research",
      title: "Research & Technology",
      icon: Leaf,
      description:
        "Scientific validation, product R&D, and agro-tech integration for sustainable NTFP value chains.",
      partners: ["CSIR", "ICAR", "ICMR", "NIFTEM", "IITs (via RuTAGe)"],
      color: "from-emerald-500 to-teal-600",
    },
    {
      id: "private",
      title: "Private Sector & Markets",
      icon: Globe,
      description:
        "Contract manufacturing, CSR funding, and digital market access through e-commerce and wellness brands.",
      partners: [
        "FMCG & Pharma Companies",
        "Wellness Brands",
        "Amazon Karigar",
        "Flipkart Samarth",
        "ONDC",
      ],
      color: "from-purple-500 to-indigo-600",
    },
    {
      id: "civil",
      title: "Civil Society & Community",
      icon: Users,
      description:
        "Grassroots mobilization, cultural preservation, and last-mile implementation through local networks.",
      partners: [
        "Local NGOs",
        "Artisan Collectives",
        "Farmer Producer Organizations (FPOs)",
        "Tribal Women SHGs",
      ],
      color: "from-amber-500 to-orange-600",
    },
    {
      id: "logistics",
      title: "Logistics & Retail",
      icon: Package,
      description:
        "End-to-end supply chain enablement—from forest to consumer—with cold chain and rural retail linkages.",
      partners: [
        "Cold Chain Providers",
        "Rural-to-Retail Distributors",
        "Eco-Resorts & Tourism Partners",
      ],
      color: "from-pink-500 to-rose-600",
    },
  ];

  // Color map for marquee & cards
  const categoryColorMap = {
    government: "bg-blue-500/10 border-blue-500/20 text-blue-700",
    research: "bg-emerald-500/10 border-emerald-500/20 text-emerald-700",
    private: "bg-purple-500/10 border-purple-500/20 text-purple-700",
    civil: "bg-amber-500/10 border-amber-500/20 text-amber-700",
    logistics: "bg-pink-500/10 border-pink-500/20 text-pink-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-violet-100/10 to-pink-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Hero */}
          <section className="text-center max-w-5xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-semibold text-blue-800 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full border border-blue-200/50 shadow-sm backdrop-blur-sm">
                <Award className="size-4" />
                Collective Action for Systemic Change
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-800 to-emerald-800 leading-tight tracking-tight mb-8">
                A Unified{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Stakeholder Ecosystem
                  </span>
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-60" />
                </span>
                <br />
                Powering{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    Inclusive Growth
                  </span>
                  <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-60" />
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed max-w-4xl mx-auto font-medium">
                Swabhimaan thrives on deep collaboration across five
                pillars—government, science, markets, community, and
                logistics—to ensure sustainable impact at scale in tribal
                Jharkhand.
              </p>
            </div>
          </section>

          {/* Stakeholder Categories */}
          <section>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Pillars of Partnership
              </h2>
              <p className="text-slate-600 text-lg max-w-3xl mx-auto">
                Each stakeholder group plays a distinct, interlinked role in
                building a resilient rural economy.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {stakeholderCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={category.id}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200/50 bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
                  >
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${category.color} opacity-80`}
                    />
                    <CardContent className="relative z-10 p-6 md:p-7">
                      <div className="flex items-start gap-5">
                        <div
                          className={`p-3.5 rounded-2xl bg-gradient-to-r ${category.color} shadow-md group-hover:scale-105 transition-transform duration-300`}
                        >
                          <Icon className="size-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                            {category.title}
                          </h3>
                          <p className="text-slate-600 text-base leading-relaxed mb-5">
                            {category.description}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {category.partners.map((partner, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1.5 text-xs md:text-sm font-medium text-slate-700 bg-white/80 rounded-lg border border-slate-200/70 shadow-sm hover:bg-slate-50 hover:shadow-md transition-all"
                              >
                                {partner}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Marquee — Full Width */}
          <section className="relative">
            <div className="text-center mb-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Together, We Scale Impact
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mt-4" />
            </div>

            <div className="w-full overflow-hidden">
              <div className="relative bg-white/60 backdrop-blur-sm border-y border-slate-200/50">
                <Marquee pauseOnHover className="[--duration:60s] py-6">
                  {stakeholderCategories.flatMap((category) =>
                    category.partners.map((partner) => (
                      <div
                        key={`${category.id}-${partner}`}
                        className={`mx-4 px-5 py-3 rounded-xl border font-medium transition-all duration-300 hover:scale-105 hover:shadow-md backdrop-blur-sm whitespace-nowrap ${
                          categoryColorMap[
                            category.id as keyof typeof categoryColorMap
                          ] || "bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {partner}
                      </div>
                    ))
                  )}
                </Marquee>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Closing Vision */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-blue-200/10 to-cyan-300/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 relative inline-block">
            One Mission, Many Hands
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" />
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 leading-relaxed max-w-4xl mx-auto">
            By weaving together policy, innovation, capital, and community,
            Swabhimaan creates a replicable model for{" "}
            <span className="font-bold text-cyan-700">
              tribal-led, green, and inclusive development
            </span>{" "}
            —where every partner is a co-architect of change.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Stakeholders;
