import { Metadata } from "next";
import { FaWrench, FaLightbulb, FaCogs, FaHandsHelping, FaSyncAlt, FaSeedling } from "react-icons/fa";
import CountUp from "@/components/CountUp";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export const metadata: Metadata = {
  title: "RuTAGe Smart Village Centres | Swabhimaan",
  description:
    "Where high-tech innovation meets grassroots inclusion — powering tribal communities through co-designed, context-aware solutions in Dumaria Block.",
};

const innovationStats = [
  { id:"hubs" ,label: "Innovation Hubs", value: 1, suffix: "", color: "from-blue-500 to-cyan-600" },
  { label: "Prototypes Built", value: 12, suffix: "+", color: "from-indigo-500 to-purple-600" },
  { label: "Local Tech Operators Trained", value: 27, suffix: "+", color: "from-emerald-500 to-teal-600" },
  { label: "Tech Adoption Rate", value: 94, suffix: "%", color: "from-amber-500 to-orange-600" },
];

const innovations = [
  {
    id: "moisture-analyzer",
    title: "NTFP Moisture Analyzer",
    icon: FaSeedling,
    gradient: "from-emerald-500/10 via-green-500/5 to-teal-500/10",
    titleColor: "text-emerald-900",
    iconBg: "bg-emerald-500",
    impact: "↓85% spoilage | ↑18-month shelf life",
    content: (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
              <Image
                src="/dummy.png"
                alt="NTFP Moisture Analyzer in use"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-2xl" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4">
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              Co-designed with tamarind processors in Kesharpur, this ₹8,000 portable device replaces guesswork with precision — ensuring moisture stays at 8-12%.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>30-second digital readout with smartphone logging</li>
              <li>Local youth trained to assemble & calibrate units</li>
              <li>12 units deployed, generating ₹40,000+ in local micro-enterprise</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "bamboo-machine",
    title: "Semi-Automated Bamboo Carving",
    icon: FaCogs,
    gradient: "from-amber-500/10 via-orange-500/5 to-red-500/10",
    titleColor: "text-amber-900",
    iconBg: "bg-amber-500",
    impact: "↑120% output | ↓100% injury claims",
    content: (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
              <Image
                src="/dummy.png"
                alt="Artisan using bamboo machine"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-2xl" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4">
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              A ₹1.2L machine that <em>assists</em> — not replaces — artisans. Reduces physical strain while preserving creative control.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>60% less manual effort, 8-10 pieces/day (vs 3-4)</li>
              <li>Payback in 8-10 months via ₹1,200-1,400/day extra income</li>
              <li>Reviving youth interest in traditional bamboo crafts</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "bio-waste",
    title: "Community Bio-Waste Converter",
    icon: FaSyncAlt,
    gradient: "from-teal-500/10 via-cyan-500/5 to-emerald-500/10",
    titleColor: "text-teal-900",
    iconBg: "bg-teal-500",
    impact: "50 kg/day | ₹3–4L/year profit post-break-even",
    content: (
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto aspect-[2/3]">
              <Image
                src="/dummy.png"
                alt="Bio-waste converter system"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-2xl shadow-2xl border border-white/20 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-transparent rounded-2xl" />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-4">
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              Turns 8,000 tonnes/year of agro-waste into biogas, biofertilizer, and biochar — solving pollution + unlocking income.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>Funded via blended finance: ₹15L grant, ₹7L loan, ₹3L CSR</li>
              <li>2,000 cu.m biogas + 200 kg biofertilizer/month</li>
              <li>Zero-waste loop supporting circular livelihoods</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
];

const RutageCentres = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Decorative Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-200/20 to-cyan-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-100/10 to-purple-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-28">
          {/* Hero Section */}
          <section className="text-center max-w-5xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-indigo-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-semibold text-blue-800 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full border border-blue-200/50 shadow-sm backdrop-blur-sm">
                <FaWrench className="w-4 h-4" />
                Rural Technology Action Group
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-900 leading-tight tracking-tight mb-8">
                Where Innovation Meets{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    Inclusion
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-60" />
                </span>
                <br />
                <span className="relative">
                  <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                    RuTAGe Smart Village Centres
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full opacity-60" />
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed max-w-4xl mx-auto font-medium">
                A national mission led by <strong>IIT Kharagpur</strong> — co-implemented in Dumaria Block to prove that <em>villages can be centers of technological excellence</em>, not just recipients of urban solutions.
              </p>
            </div>
          </section>

          {/* Stats */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                Building Local Tech Capacity
              </h2>
              <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mx-auto" />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {innovationStats.map((stat, index) => {
                const Icon = stat.id === "hubs" ? FaWrench : FaLightbulb;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white/70 backdrop-blur-sm border border-slate-100 hover:bg-white transition-colors duration-300">
                      <div
                        className={`p-3 mb-4 rounded-xl bg-gradient-to-br ${stat.color}`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>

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
                        {stat.suffix && (
                          <span className="ml-1 text-xl font-bold text-blue-600">
                            {stat.suffix}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-slate-600 text-sm md:text-base font-medium">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Core Philosophy */}
          <section className="max-w-5xl mx-auto bg-gradient-to-r from-blue-50/80 via-white/60 to-indigo-50/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden border border-blue-100">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-200/10 to-indigo-200/5" />
            <div className="relative z-10">
              <blockquote className="text-2xl md:text-3xl font-semibold text-slate-800 italic text-center max-w-4xl mx-auto leading-relaxed">
                &ldquo;The village is not a miniature city. It is a distinct context — with distinct challenges and assets.
                <br />
                <span className="text-blue-700 font-bold">
                  Technology must be co-designed — not transferred.
                </span>&rdquo;
              </blockquote>
              <p className="mt-6 text-center text-slate-600">
                — Dr. Anand Kanan, National Technical Advisory Committee, SWABHIMAAN
              </p>
            </div>
          </section>

          {/* Innovation Cycle */}
          <section>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                The RuTAGe Innovation Cycle
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto">
                A structured, community-driven loop that turns local pain points into scalable, locally owned solutions.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { label: "Problem Identification", months: "M1–M2", icon: FaHandsHelping },
                { label: "Co-Design", months: "M2–M4", icon: FaLightbulb },
                { label: "Prototype & Test", months: "M4–M8", icon: FaWrench },
                { label: "Deploy & Scale", months: "M8–M12", icon: FaSyncAlt },
                { label: "Learn & Iterate", months: "Ongoing", icon: FaCogs },
              ].map((phase, idx) => (
                <div
                  key={idx}
                  className={`relative text-center p-6 rounded-2xl bg-white/80 backdrop-blur-md border shadow-lg ${
                    idx === 2 ? "z-10 scale-105 bg-gradient-to-b from-indigo-50 to-white" : ""
                  }`}
                >
                  <div
                    className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-r from-indigo-500 to-blue-600 shadow-lg`}
                  >
                    <phase.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800">{phase.label}</h3>
                  <p className="text-sm text-slate-600 mt-2">{phase.months}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Innovations Bento Grid */}
          <section>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Proven Innovations in Action
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto">
                Three flagship solutions — born in Dumaria, built by locals, scaled for impact.
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto" />
            </div>

            <div className="grid  grid-cols-1 lg:grid-cols-2 gap-8">
              {innovations.map((item) => (
                <div key={item.id} className="group perspective-1000">
                  <Card
                    className={`relative overflow-hidden rounded-3xl backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                    />
                    <CardContent className="relative z-10 p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`p-3 rounded-xl ${item.iconBg} shadow-lg`}
                        >
                          <item.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className={`text-xl font-bold ${item.titleColor}`}>
                            {item.title}
                          </h3>
                          <span className="inline-block mt-1 px-3 py-1 text-xs font-semibold bg-white/80 text-slate-700 rounded-full shadow-sm">
                            {item.impact}
                          </span>
                        </div>
                      </div>
                      <div>{item.content}</div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </section>

          {/* Ecosystem & Future Vision */}
          <section className="text-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-blue-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
                Beyond the Centre: A Living Innovation Ecosystem
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full mx-auto mb-8" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
                {[
                  { title: "Govt. Alignment", desc: "DH, Agri, RE Dept." },
                  { title: "Research", desc: "IIT KGP, NIT JSR" },
                  { title: "Industry", desc: "ONDC, Eco-Retailers" },
                  { title: "Community", desc: "Demo Days, CICs*" },
                ].map((item, idx) => (
                  <div key={idx} className="p-5 bg-white/70 backdrop-blur rounded-2xl border border-slate-200">
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-slate-600 mt-1 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-600 italic text-sm mt-2">
                *CICs = Community Innovation Committees - local bodies driving post-2027 sustainability
              </p>

              <Card className="max-w-4xl mx-auto border-0 bg-gradient-to-r from-indigo-50/80 via-white/60 to-blue-50/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-white/20">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/20 to-blue-300/10" />
                <CardHeader className="relative z-10 pb-4">
                  <CardTitle className="text-2xl md:text-3xl font-bold text-indigo-800 flex items-center justify-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl shadow-lg">
                      <FaLightbulb className="h-6 w-6 text-white" />
                    </div>
                    The Vision: Villages as Innovation Labs
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 pt-0 pb-8 text-slate-700">
                  <p className="text-lg md:text-xl leading-relaxed">
                    “Five years ago, I thought technology was only for cities. Now I operate a bio-waste converter  and teach my sons about machines.”<br />
                    <span className="font-semibold text-indigo-700">— Anju Kumari, Operator-in-Training</span>
                  </p>
                  <p className="mt-4">
                    By 2027, RuTAGe in Dumaria will be fully community-run  proving that <strong>inclusion and innovation</strong> can co-evolve.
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

export default RutageCentres;