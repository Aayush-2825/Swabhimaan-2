import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://facebook.com",
    color: "bg-blue-600 hover:bg-blue-700",
  },
  {
    name: "X",
    icon: FaXTwitter,
    href: "https://twitter.com",
    color: "bg-black hover:bg-black",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://linkedin.com",
    color: "bg-blue-800 hover:bg-blue-900",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://instagram.com",
    color: "bg-pink-500 hover:bg-pink-600",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "https://youtube.com",
    color: "bg-red-600 hover:bg-red-700",
  },
];
