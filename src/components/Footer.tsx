import { QuickLinks, UsefulLinks } from "@/constants/FooterMenu";
import { socialLinks } from "@/constants/SocialLinks";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Separator } from "./ui/separator";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-orange-600/10 via-transparent to-green-600/10 pointer-events-none" />

      <div className="container mx-auto px-4 py-10 relative z-10">
        {/* 🌐 Social Links */}
        <div className="text-center mb-10">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <h3 className="text-xl font-bold text-white">Follow Us</h3>
            <div className="flex justify-center flex-wrap gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 sm:p-4 rounded-full  transition-transform duration-300 transform hover:scale-110 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-orange-500 ${social.color}`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <IconComponent className="h-4 w-4 text-white" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800" />

        {/* 🌍 Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mt-10 px-2">
          {/* 🔗 Footer Menus */}
          <div className="flex flex-wrap gap-16">
            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-5 relative after:content-[''] after:block after:w-10 after:h-[2px] after:bg-orange-500 after:mt-2">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {QuickLinks.map((section, index) => (
                  <li key={index}>
                    <Link
                      href={section.link}
                      className="block text-gray-400 hover:text-orange-400 transition-colors duration-200 ease-in-out text-sm"
                    >
                      {section.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-5 relative after:content-[''] after:block after:w-10 after:h-[2px] after:bg-orange-500 after:mt-2">
                Useful Links
              </h4>
              <ul className="space-y-3">
                {UsefulLinks.map((section, index) => (
                  <li key={index}>
                    <Link
                      href={section.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gray-400 hover:text-orange-400 transition-colors duration-200 ease-in-out text-sm"
                    >
                      {section.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 📞 Contact Section */}
          <div className="flex flex-col gap-6 text-gray-400 max-w-sm">
            <h4 className="text-xl font-semibold text-white mb-2 relative after:content-[''] after:block after:w-10 after:h-[2px] after:bg-orange-500 after:mt-2">
              Contact Us
            </h4>

            <div className="space-y-5 text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-1" />
                <address className="not-italic">
                  Tower 2A, 6th Floor, Ecospace Business Park, Premises II F/11,
                  New Town, Action Area II, Rajarhat, Kolkata - 700156
                </address>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-1" />
                <address className="not-italic">
                  Villages of Bakrakocha, Barabotla, Karansai, Baredih,
                  Dholabera, Arapahi (Dumaria Block, East Singhbhum, Jharkhand)
                </address>
              </div>

              <div className="flex flex-col gap-2">
                {["csraprnmc@gmail.com", "Soumanil2026@gmail.com"].map(
                  (email) => (
                    <div key={email} className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="hover:text-orange-400 transition">
                        {email}
                      </span>
                    </div>
                  )
                )}
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="hover:text-orange-400 transition">
                  +91 8448474038
                </span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800 mt-10" />

        {/* ⚖️ Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-6 gap-3 text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Swabhimaan. All rights reserved.</p>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
            <Link
              href="/policy"
              className="hover:text-green-400 transition-colors duration-200 ease-in-out focus:outline-none focus:underline"
            >
              Website Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
