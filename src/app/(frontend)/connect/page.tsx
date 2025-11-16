import { MessageCircle, HelpCircle, BookOpen, MapPin } from "lucide-react";
import Link from "next/link";

const ConnectWithUs = () => {
  const actions = [
    {
      id: "suggestion",
      title: "Drop Suggestion",
      icon: MessageCircle,
      desc: "Share ideas for community impact",
      href: "/connect/suggestion",
    },
    {
      id: "help",
      title: "Help Center",
      icon: HelpCircle,
      desc: "Get support or report an issue",
      href: "/connect/help",
    },
    {
      id: "faq",
      title: "FAQs",
      desc: "Find answers to common questions",
      icon: BookOpen,
      href: "/connect/faq",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Banner */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/70 via-emerald-50/50 to-amber-50/30"></div>
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 mb-5 mx-auto">
            <MessageCircle
              className="h-6 w-6 text-slate-700"
              aria-hidden="true"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-medium text-slate-800 mb-3">
            We’re here to listen and help.
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto mb-8">
            Share suggestions, find answers, or get quick support from our team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/connect/suggestion"
              className="px-6 py-2.5 text-sm font-medium text-slate-700 bg-white/80 hover:bg-white backdrop-blur-sm border border-slate-300 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Drop a Suggestion
            </Link>
            <Link
              href="/connect/help"
              className="px-6 py-2.5 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-200"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Cards */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {actions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group block p-6 rounded-2xl border border-slate-200/70 bg-white/60 backdrop-blur-sm hover:bg-white/90 hover:border-slate-300 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-3 p-2.5 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 group-hover:from-slate-200 group-hover:to-slate-300 transition-colors">
                      <Icon
                        className="h-5 w-5 text-slate-700"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-medium text-slate-800 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Address Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-medium text-slate-800 text-center mb-12">
            Contact & Address
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: Office Card */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-slate-200/50 p-6 h-full flex flex-col justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 mb-4 mx-auto">
                  <MapPin
                    className="h-5 w-5 text-blue-600"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-medium text-slate-800 mb-2">
                  Registered Office
                </h3>
                <address className="text-slate-600 text-sm leading-relaxed max-w-xs mx-auto">
                  Tower 2A, 6th Floor,
                  <br />
                  Ecospace Business Park,
                  <br />
                  New Town, Kolkata – 700156
                </address>
              </div>
            </div>

            {/* Right: Detailed Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-medium text-slate-800 mb-3">
                  Registered Office
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Tower 2A, 6th Floor,
                  <br />
                  Ecospace Business Park,
                  <br />
                  Premises II F/11, New Town,
                  <br />
                  Action Area II, Rajarhat,
                  <br />
                  Kolkata – 700156
                </p>
              </div>

              <div>
                <h3 className="font-medium text-slate-800 mb-3">
                  Project Site
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Villages of Bakrakocha, Barabotla, Karansai,
                  <br />
                  Baredih, Dholabera, Arapahi
                  <br />
                  <span className="font-medium">
                    (Dumaria Block, East Singhbhum, Jharkhand)
                  </span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="font-medium text-slate-800 mb-3">Contact</h3>
                <p className="text-slate-700 font-medium">Soumanil Mukherjee</p>
                <div className="mt-2 space-y-1 text-slate-600">
                  <div>✉️ csraprnmc@gmail.com</div>
                  <div>✉️ Soumanil2026@gmail.com</div>
                  <div>📱 +91 8448474038</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConnectWithUs;
