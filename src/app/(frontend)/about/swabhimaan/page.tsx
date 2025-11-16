import { Metadata } from "next";
import CountUp from "@/components/CountUp";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee";
import Image from "next/image";

// 🌿 Use react-icons instead of lucide-react
import {
  FaMapMarkerAlt, // replaces MapPin
  FaBox, // replaces Package
  FaUsers, // replaces Users
  FaBuilding, // replaces Building2
  FaLeaf, // replaces Leaf
  FaBullseye,
  FaAward,
  FaGlobe,
} from "react-icons/fa";

export const metadata: Metadata = {
  title: "Swabhimaan | Empowering Tribal Women ",
  description:
    "A multi-stakeholder platform driving inclusive rural development through NTFP, tech innovation, and circular economy.",
};

const partners = [
  {
    title: "Visionary Guidance",
    icon: FaBullseye,
    cards: [
      "Shri Bidyut Baran Mahato, Hon'ble MP (Lok Sabha)",
      "Office of the Principal Scientific Adviser, GoI",
    ],
    color: "from-purple-500 to-indigo-600",
  },
  {
    title: "Implementation & Mobilization",
    icon: FaUsers,
    cards: ["Parwati Rural Development Society", "Birsa Yuva Seva Samiti"],
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Financial & MSME Support",
    icon: FaAward,
    cards: ["SIDBI", "NABARD"],
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "Skill & Tech Transfer",
    icon: FaGlobe,
    cards: ["KVIC", "CSIR", "ICAR", "NIPER"],
    color: "from-orange-500 to-red-600",
  },
  {
    title: "Investment & Resources",
    icon: FaBuilding,
    cards: ["CSR Partners", "Institutional Investors"],
    color: "from-pink-500 to-rose-600",
  },
];

const PartnersSection = () => {
  return (
    <section className="relative py-16">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Powered by Visionary Partners
        </h2>
        <p className="text-slate-600 text-xl max-w-3xl mx-auto leading-relaxed">
          A coalition of government, finance, science, and grassroots
          changemakers driving systemic impact.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mt-6" />
      </div>

      {/* Partner Sections */}
      <div className="space-y-12">
        {partners.map((partner, idx) => {
          const Icon = partner.icon;
          return (
            <div key={idx}>
              {/* Partner Title */}
              <h3 className="text-2xl font-semibold text-slate-800 text-center mb-4">
                {partner.title}
              </h3>

              {/* Marquee for each partner */}
              <Marquee pauseOnHover className="py-4 [--duration:20s]">
                {partner.cards.map((card, i) => (
                  <div
                    key={i}
                    className="mx-6 flex items-center gap-6 px-8 py-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 min-w-max hover:scale-105 transition-all duration-300"
                  >
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-r ${partner.color} shadow-lg`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-slate-700 font-medium text-lg whitespace-nowrap">
                      {card}
                    </span>
                  </div>
                ))}
              </Marquee>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const AboutSwabhimaan = () => {
  const statistics = [
    {
      icon: FaUsers,
      label: "Tribal Women Empowered",
      value: 3000,
      suffix: "+",
      color: "from-violet-500 via-purple-500 to-pink-500",
      bgPattern: "bg-gradient-to-br from-violet-50/80 to-purple-100/40",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Structured MSME Clusters",
      value: 7,
      suffix: "+",
      color: "from-emerald-400 via-teal-500 to-cyan-600",
      bgPattern: "bg-gradient-to-br from-emerald-50/80 to-teal-100/40",
    },
    {
      icon: FaBox,
      label: "NTFP Products",
      value: 21,
      suffix: "+",
      color: "from-amber-400 via-orange-500 to-red-500",
      bgPattern: "bg-gradient-to-br from-amber-50/80 to-orange-100/40",
    },
    {
      icon: FaBuilding,
      label: "RuTAGe Smart Village Centres",
      value: 4,
      color: "from-indigo-400 via-blue-500 to-sky-600",
      bgPattern: "bg-gradient-to-br from-indigo-50/80 to-blue-100/40",
    },
  ];

  const bentoData = [
    {
      id: "cluster",
      label: "Cluster Organization",
      gradient: "from-emerald-500/10 via-green-500/5 to-teal-500/10",
      titleColor: "text-emerald-900",
      iconBg: "bg-emerald-500",
      content: (
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
              <Image
                src="/dummy.png"
                alt="Cluster Organization"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-2xl" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-emerald-900 leading-tight">
              Mobilizing women into self-sustaining MSMEs
            </h3>
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              The initiative organizes 3,000 tribal women from the Santhal, Ho,
              and Munda communities into seven structured clusters, each
              comprising 300 women. Strategically located across villages like
              Bakrakocha, Barabotla, and Karansai, this model enables peer
              learning, efficient resource use, and collective market power.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "NTFP",
      label: "NTFP Processing",
      gradient: "from-amber-500/10 via-yellow-500/5 to-orange-500/10",
      titleColor: "text-amber-900",
      iconBg: "bg-amber-500",
      content: (
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
              <Image
                src="/dummy.png"
                alt="NTFP Processing"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-2xl" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-amber-900 leading-tight">
              Transforming raw forest materials into value-added products
            </h3>
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              Seven NTFP processing units will transform 21 forest-based
              products into value-added goods for food, pharma, wellness, and
              cosmetics. This taps into a high-potential income stream for
              tribal entrepreneurs while preserving ecological balance.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "technology",
      label: "Tech Innovation",
      gradient: "from-blue-500/10 via-indigo-500/5 to-purple-500/10",
      titleColor: "text-blue-900",
      iconBg: "bg-blue-500",
      content: (
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
                <Image
                  src="/dummy.png"
                  alt="RuTAGe Centres"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-2xl" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-900 leading-tight">
                Technology Integration Through RuTAGe Centres
              </h3>
              <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                Four RuTAGe Smart Village Centres act as rural innovation
                hubs—deploying IoT, solar power, satellite data, and organic
                solutions across 12 tech tracks. Inspired by successful pilots
                in Haryana, they bridge the digital divide and boost local
                manufacturing.
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-8">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
                <Image
                  src="/dummy.png"
                  alt="Bamboo Processing"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-transparent rounded-2xl" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-900 leading-tight">
                Bamboo-Based Economic Interventions
              </h3>
              <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                From cultivation to retail, bamboo value chains are amplified
                through skilling, eco-tourism, and market linkages via ONDC and
                Amazon—turning tradition into sustainable enterprise.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "circular",
      label: "Circular Economy",
      gradient: "from-teal-500/10 via-cyan-500/5 to-emerald-500/10",
      titleColor: "text-teal-900",
      iconBg: "bg-teal-500",
      content: (
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
                <Image
                  src="/dummy.png"
                  alt="Bio-CNG Plant"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-transparent rounded-2xl" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-teal-900 leading-tight">
                Bio-CNG Plant Development
              </h3>
              <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                A Bio-CNG plant (operational within 9 months) will convert
                agro-waste into clean energy—solving waste management, creating
                jobs, and reducing fossil fuel dependence, modeled after
                successful units in Punjab and Indore.
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-8">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
                <Image
                  src="/dummy.png"
                  alt="Integrated Ecosystem"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-2xl" />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-teal-900 leading-tight">
                Integrated Livelihood Ecosystem
              </h3>
              <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                By weaving NTFP processing, bamboo crafts, and clean energy into
                a circular model, Swabhimaan creates layered income streams
                while promoting eco-tourism and cultural heritage.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-violet-100/10 to-pink-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-32">
          {/*  Hero Section */}
          <section className="text-center max-w-5xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-blue-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-semibold text-emerald-800 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full border border-emerald-200/50 shadow-sm backdrop-blur-sm">
                <FaLeaf className="w-4 h-4" />
                Building a Green & Inclusive Future
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-800 to-blue-900 leading-tight tracking-tight mb-8">
                Empowering{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                    3,000 Tribal Women
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full opacity-60" />
                </span>
                <br />
                Building a{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    Green Economy
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-60" />
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed max-w-4xl mx-auto font-medium">
                Swabhimaan is a transformative multi-stakeholder platform
                driving inclusive rural development in{" "}
                <span className="font-semibold text-emerald-700">
                  Dumaria Block, East Singhbhum, Jharkhand
                </span>
                —integrating agri-tech, equity, and sustainable enterprise to
                uplift tribal communities.
              </p>
            </div>
          </section>

          {/*Statistics Section */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                Impact by Numbers
              </h2>
              <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto" />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {statistics.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-100 hover:bg-white transition-colors duration-300">
                      {/* Icon */}
                      <div
                        className={`p-3 mb-4 rounded-xl bg-gradient-to-br ${stat.color}`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>

                      {/* Counter */}
                      <div className="flex items-baseline justify-center">
                        <CountUp
                          from={0}
                          to={stat.value}
                          separator=","
                          direction="up"
                          duration={2}
                          delay={index * 0.2}
                          className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600"
                        />
                        {stat.suffix === "+" && (
                          <span className="ml-1 text-xl font-bold text-emerald-600">
                            +
                          </span>
                        )}
                      </div>

                      {/* Label */}
                      <p className="mt-2 text-slate-600 text-sm md:text-base font-medium">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Our Comprehensive Approach
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {bentoData.map((item) => (
                <div key={item.id} className="group perspective-1000">
                  <Card
                    className={`relative overflow-hidden rounded-3xl backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1`}
                  >
                    {/* Gradient Background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                    />

                    {/* Content */}
                    <CardContent className="relative z-10 p-6 md:p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`p-3 rounded-xl ${item.iconBg} shadow-lg`}
                        >
                          {item.id === "cluster" && (
                            <FaMapMarkerAlt className="h-6 w-6 text-white" />
                          )}
                          {item.id === "NTFP" && (
                            <FaBox className="h-6 w-6 text-white" />
                          )}
                          {item.id === "technology" && (
                            <FaUsers className="h-6 w-6 text-white" />
                          )}
                          {item.id === "circular" && (
                            <FaBuilding className="h-6 w-6 text-white" />
                          )}
                        </div>
                        <h3 className={`text-xl font-bold ${item.titleColor}`}>
                          {item.label}
                        </h3>
                      </div>
                      <div className="mt-4">{item.content}</div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </section>

          {/* Partners Section */}
          <PartnersSection />

          {/* Future Vision Section */}
          <section className="text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-teal-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
                Pathway for Sustainable & Inclusive Growth
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mb-8" />

              <p className="text-slate-700 text-xl max-w-5xl mx-auto mb-6 leading-relaxed">
                Beyond economics—Swabhimaan fosters women&aposs leadership,
                market access, and institutional synergy to build a{" "}
                <span className="font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  green, inclusive, and resilient rural economy
                </span>
                .
              </p>
              <p className="text-slate-700 text-xl max-w-5xl mx-auto mb-12 leading-relaxed">
                This multi-stakeholder model is poised to make East Singhbhum a
                national benchmark for tribal-centric sustainable development.
              </p>

              <Card className="max-w-4xl mx-auto border-0 bg-gradient-to-r from-emerald-50/80 via-white/60 to-teal-50/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden  border-white/20">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/20 to-teal-300/10" />
                <CardHeader className="relative z-10 pb-4">
                  <CardTitle className="text-2xl md:text-3xl font-bold text-emerald-800 flex items-center justify-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                      <FaMapMarkerAlt className="h-6 w-6 text-white" />
                    </div>
                    Special Economic Zone Vision
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 pt-0 pb-8 text-slate-700 text-center">
                  <p className="text-lg md:text-xl leading-relaxed">
                    By <strong className="text-emerald-700">July 2026</strong>,
                    we aim to propose Dumaria as India&aposs first{" "}
                    <strong className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                      NTFP & Bamboo-based Special Economic Zone
                    </strong>{" "}
                    under DPIIT—unlocking green incentives and scaling tribal
                    entrepreneurship nationwide.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutSwabhimaan;
