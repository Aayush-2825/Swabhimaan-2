import { Card, CardContent} from "@/components/ui/card";
import { Leaf} from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";
import MotionDiv from "@/components/MotionDiv";

export const metadata: Metadata = {
  title: "Swabhimaan | About Jharkhand ",
  description: "Swavhimaan works and impact on the Jharkhand",
};

const AboutJharkhand = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-orange-300/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-green-100/10 to-emerald-200/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-32">
          {/* Hero Section */}
          <section className="text-center max-w-5xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-amber-500/5 rounded-3xl blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 text-sm font-semibold text-emerald-800 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-full border border-emerald-200/50 shadow-sm backdrop-blur-sm">
                <Leaf className="w-4 h-4" />
                Land of Forests, Minerals & Tribal Heritage
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-emerald-800 to-amber-900 leading-tight tracking-tight mb-8">
                Jharkhand: Where Opportunity Meets{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-emerald-600 to-amber-600 bg-clip-text text-transparent">
                    Responsibility
                  </span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full opacity-60" />
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed max-w-4xl mx-auto font-medium">
                A state rich in natural wealth and cultural diversity—yet held
                back by systemic gaps. Swabhimaan is bridging this divide
                through inclusive, forest-based livelihoods.
              </p>
            </div>
          </section>

          {/* Context Section — Bento Style */}
          <section className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Bento 1: The Jharkhand Context */}
              <MotionDiv>
                <Card className="relative overflow-hidden rounded-3xl backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-teal-500/10" />
                  <CardContent className="relative z-10 p-6 md:p-8">
                    <div className="mb-4 relative w-full aspect-video rounded-xl overflow-hidden border border-emerald-200/50 shadow-sm">
                      <Image
                        src="/dummy.png" // or .svg
                        alt="Villages of Dumaria Block: Bakrakocha, Barabotla, Karansai, Baredih, Dholabera, Arapahi"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        priority={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    </div>
                    <div className="flex items-start gap-4 mb-6">
                      <h2 className="text-2xl font-bold text-emerald-900">
                        The Promise and the Gap
                      </h2>
                    </div>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      Jharkhand, endowed with rich mineral deposits, expansive
                      forests, and significant tribal diversity, presents unique
                      challenges and possibilities for inclusive growth.
                      Agriculture and forest produce—especially Non-Timber
                      Forest Produce (NTFP)—are central to rural survival and
                      income, positioning the state as a critical focus for
                      sustainable development interventions.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      The Swabhimaan seeks to harness these resources by
                      empowering tribal women with technology-enabled,
                      market-driven livelihood opportunities, thus bridging gaps
                      in income, health, and gender equity.
                    </p>
                  </CardContent>
                </Card>
              </MotionDiv>

              {/* Bento 2: NTFP Economy */}
              <MotionDiv>
                <Card className="relative overflow-hidden rounded-3xl backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-red-500/10" />
                  <CardContent className="relative z-10 p-6 md:p-8">
                    <div className="mb-4 relative w-full aspect-video rounded-xl overflow-hidden border border-emerald-200/50 shadow-sm">
                      <Image
                        src="/dummy.png" // or .svg
                        alt="Villages of Dumaria Block: Bakrakocha, Barabotla, Karansai, Baredih, Dholabera, Arapahi"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        priority={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    </div>
                    <div className="flex items-start gap-4 mb-6">
                      <h2 className="text-2xl font-bold text-amber-900">
                        Forests as Economic Backbone
                      </h2>
                    </div>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      Jharkhand&apos;s topography is dominated by forests,
                      hills, and mineral resources, yet most rural and tribal
                      populations face limited access to education, healthcare,
                      and market opportunities. The state is home to several
                      tribal groups, including the Santhal, Ho, Munda, and
                      Bhumij communities.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      Forests provide an array of NTFPs—such as medicinal
                      plants, wild fruits, bamboo, honey, and seeds—forming the
                      economic backbone for tribal households. Yet, exploitative
                      middlemen, scarce processing infrastructure, and poor
                      market linkages often deprive tribes of fair economic
                      returns. Addressing these barriers is key to both
                      harnessing opportunity and fulfilling social
                      responsibility.
                    </p>
                  </CardContent>
                </Card>
              </MotionDiv>
            </div>
          </section>

          {/* East Singhbhum Section */}
          <section className="max-w-7xl mx-auto">
            <MotionDiv>
              <Card className="relative overflow-hidden rounded-3xl backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-purple-500/10" />
                <CardContent className="relative z-10 p-6 md:p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-blue-900">
                      East Singhbhum: Tribal Heritage & Ecosystem Potential
                    </h2>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-10 items-start">
                    <div>
                      <p className="text-slate-700 leading-relaxed mb-6">
                        East Singhbhum, situated in the southern part of
                        Jharkhand atop the Chota Nagpur Plateau, is renowned for
                        its dense forests, rolling plateaus, and vibrant tribal
                        culture. The Dumaria Block, where the Swabhimaan
                        initiative is anchored, is officially recognized as an
                        “aspirational block” by national development
                        authorities—a designation reflecting both its
                        development deficits and transformative potential.
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        The block comprises villages like Bakrakocha, Barabotla,
                        Karansai, Baredih, Dholabera, and Arapahi, with a
                        population predominantly consisting of Santhal, Ho, and
                        Munda tribes. These communities preserve rich traditions
                        of forest produce collection, agricultural practices,
                        and handicraft work, yet face challenges of poverty,
                        youth migration, and lack of value addition
                        opportunities.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-800">
                        Key Villages:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Bakrakocha",
                          "Barabotla",
                          "Karansai",
                          "Baredih",
                          "Dholabera",
                          "Arapahi",
                        ].map((village) => (
                          <span
                            key={village}
                            className="px-3 py-1.5 bg-white/80 backdrop-blur-sm text-sm font-medium text-slate-700 rounded-full border border-slate-200"
                          >
                            {village}
                          </span>
                        ))}
                      </div>

                      {/* Map Placeholder */}
                      <div className="mt-6 relative w-full aspect-video rounded-xl overflow-hidden border border-emerald-200/50 shadow-sm">
                        <Image
                          src="/eastSinghbhum.png" // or .svg
                          alt="Villages of Dumaria Block: Bakrakocha, Barabotla, Karansai, Baredih, Dholabera, Arapahi"
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                          priority={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MotionDiv>
          </section>

          {/* Vision Banner */}
          <section className="text-center relative py-20 px-4 sm:px-6 lg:px-8">
            {/* Soft ambient glow — matching Closing Vision style */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-emerald-300/10 to-amber-300/10 rounded-full blur-3xl" />
              <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-amber-200/10 to-emerald-200/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
                Building a Forest-Based Green Economy
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full mx-auto mb-12" />

              <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto">
                By empowering tribal women as stewards of forest wealth,
                Swabhimaan is turning ecological assets into dignified,
                sustainable livelihoods—proving that conservation and prosperity
                can grow together.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutJharkhand;
