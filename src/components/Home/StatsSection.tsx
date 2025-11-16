"use client";
import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/CountUp";
import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { IndianRupee, MapPin, Package, Users } from "lucide-react";


 const statistics = [
    {
      icon: Users,
      label: "Women Empowered",
      value: 3000,
      suffix: "+",
      color: "bg-blue-900",
      description: "3,000 women empowered across 7 clusters in 90 villages.",
    },
    {
      icon: MapPin,
      label: "Villages Connected",
      value: 90,
      suffix: "+",
      color: "bg-green-600",
      description: "Coverage across 90 villages in 7 clusters.",
    },
    {
      icon: Package,
      label: "NTFP Products",
      value: 21,
      suffix: "+",
      color: "bg-orange-600",
      description:
        "21 forest products integrated with NTFP processing, Bio-CNG, bamboo livelihoods, eco-tourism, and digital marketplaces.",
    },
    {
      icon: IndianRupee,
      label: "Crore Investment",
      value: 100,
      suffix: "₹",
      prefix: "cr",
      color: "bg-green-600",
      description:
        "₹100 Crore blended finance via CSR, private equity, and government schemes (FY 2025–28).",
    },
  ];

export default function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
   <section
        ref={ref}
        aria-labelledby="impact-heading"
        className="py-16 sm:py-20 px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12 sm:mb-16">
            <h2
              id="impact-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3"
            >
              Our Impact & Achievements
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mb-4 rounded-full" />
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Empowering communities and creating sustainable change through
              innovative solutions
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={stat.label}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col items-center text-center"
                >
                  <CardContent className="p-6 flex flex-col items-center justify-center">
                    {/* Icon */}
                    <div className="mb-4 flex items-center justify-center">
                      <div
                        className={`inline-flex items-center justify-center p-4 rounded-full ${stat.color} shadow-sm`}
                      >
                        <Icon
                          className="h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Count */}
                    <div className="mb-2 flex items-center justify-center">
                      {visible && (
                        <div className="flex items-baseline justify-center space-x-1">
                          {stat.suffix === "₹" && (
                            <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                              ₹
                            </span>
                          )}
                          <CountUp
                            from={0}
                            to={stat.value}
                            separator=","
                            duration={1.5}
                            delay={index * 0.2}
                            className="text-3xl sm:text-4xl font-bold text-gray-900"
                          />
                          {stat.suffix === "+" && (
                            <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                              +
                            </span>
                          )}
                          {stat.prefix && (
                            <span className="text-lg sm:text-xl font-semibold text-gray-500 ml-1">
                              {stat.prefix}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Label with Tooltip */}
                    <Tooltip>
                      <TooltipTrigger>
                        <h3 className="text-lg sm:text-xl font-medium text-gray-800 cursor-pointer mt-1">
                          {stat.label}
                        </h3>
                      </TooltipTrigger>
                      <TooltipContent
                        className="max-w-xs sm:max-w-sm bg-gray-800 text-white rounded-lg shadow-lg p-3 relative"
                        side="top"
                        align="center"
                      >

                        <p className="text-sm sm:text-base">
                          {stat.description}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-medium text-gray-600">
                Data updated regularly
              </span>
            </div>
          </div>
        </div>
      </section>
  );
}
