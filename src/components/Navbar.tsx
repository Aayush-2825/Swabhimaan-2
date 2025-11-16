"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoMenu  } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavMenu, NavButtons } from "@/constants/NavMenu";
import Image from "next/image";
import { DialogTitle } from "./ui/dialog";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null
  );
  const pathname = usePathname();

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  // ---------- Desktop Nav Item ----------
  const DesktopNavItem = ({ item }: { item: (typeof NavMenu)[0] }) => {
    const [open, setOpen] = useState(false);
    const hasSublinks = item.sublinks && item.sublinks.length > 0;

    if (hasSublinks) {
      return (
        <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
          <div
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`relative text-sm font-medium hover:text-primary hover:bg-primary/5 group px-3 py-2 rounded-lg ${
                  isActive(item.link)
                    ? "text-primary bg-primary/10"
                    : "text-foreground/80"
                }`}
              >
                <span className="flex items-end justify-center gap-2">
                  {item.name}
                  <FaChevronDown className="h-2 w-2 transition-transform group-data-[state=open]:rotate-180" />
                </span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="grid grid-cols-1 lg:grid-cols-2 gap-2 w-72 lg:w-80 p-3 shadow-lg border border-border/50 bg-background/95 backdrop-blur-sm"
              sideOffset={8}
            >
              {item.sublinks.map((sublink) => (
                <Link key={sublink.link} href={sublink.link} passHref>
                  <DropdownMenuItem
                    className={`flex flex-col items-start p-3 rounded-md hover:bg-primary/5 cursor-pointer ${
                      isActive(sublink.link)
                        ? "bg-primary/10 border-l-2 border-primary"
                        : ""
                    }`}
                  >
                    <span className="font-medium text-sm">{sublink.name}</span>
                    {sublink.subtitle && (
                      <span className="hidden lg:block text-xs text-muted-foreground mt-1 leading-relaxed">
                        {sublink.subtitle}
                      </span>
                    )}
                  </DropdownMenuItem>
                </Link>
              ))}
            </DropdownMenuContent>
          </div>
        </DropdownMenu>
      );
    }

    // ✅ Non-dropdown items (like About, Contact)
    return (
      <Link href={item.link}>
        <Button
          variant="ghost"
          className={`text-sm font-medium hover:text-primary hover:bg-primary/5 px-3 py-2 rounded-lg ${
            isActive(item.link)
              ? "text-primary bg-primary/10"
              : "text-foreground/80"
          }`}
        >
          {item.name}
        </Button>
      </Link>
    );
  };

  // ---------- Mobile Nav ----------
  const MobileNavItem = ({ item }: { item: (typeof NavMenu)[0] }) => {
    const hasSublinks = item.sublinks && item.sublinks.length > 0;
    const isExpanded = expandedMobileItem === item.name;

    const handleToggle = () => {
      if (hasSublinks) setExpandedMobileItem(isExpanded ? null : item.name);
    };

    return (
      <div className="border-b border-border/20">
        {/* Main Button */}
        <button
          onClick={handleToggle}
          className="flex w-full items-center justify-between py-3 px-4 text-base font-semibold text-foreground hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
        >
          {/* If item has no sublinks — make it clickable */}
          {hasSublinks ? (
            item.name
          ) : (
            <Link
              href={item.link}
              onClick={() => setIsMobileOpen(false)}
              className={`block w-full text-left ${
                isActive(item.link)
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              {item.name}
            </Link>
          )}

          {hasSublinks && (
            <FaChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isExpanded ? "rotate-180 text-primary" : "text-muted-foreground"
              }`}
            />
          )}
        </button>

        {/* Dropdown */}
        {hasSublinks && isExpanded && (
          <div className="mt-1 ml-3 rounded-md bg-muted/30 py-2">
            {item.sublinks.map((sub) => (
              <Link
                key={sub.link}
                href={sub.link}
                onClick={() => setIsMobileOpen(false)}
                className={`block py-2 pl-6 pr-3 text-sm rounded-md transition-colors ${
                  isActive(sub.link)
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  const MobileNavLinks = () => (
    <div className="mt-2 pt-4 border-t border-border/20">
      {NavButtons.map((btn) => (
        <div key={btn.name} className="border-b border-border/10">
          <Link
            href={btn.link}
            onClick={() => setIsMobileOpen(false)}
            className={`block w-full py-3 px-4 text-base font-semibold rounded-md transition-colors ${
              isActive(btn.link)
                ? "bg-primary/10 text-primary"
                : "text-foreground hover:bg-primary/5 hover:text-primary"
            }`}
          >
            {btn.name}
          </Link>
        </div>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container flex h-20 items-center justify-between px-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80">
          <Image src={"/logo.jpg"} alt="Logo" height={35} width={150} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          {NavMenu.map((item) => (
            <DesktopNavItem key={item.name} item={item} />
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {NavButtons.map((btn) => (
            <Button
              key={btn.name}
              variant="default"
              size="sm"
              asChild
              className="bg-primary hover:bg-primary/90 shadow-sm rounded-lg"
            >
              <Link href={btn.link}>{btn.name}</Link>
            </Button>
          ))}
        </div>

        {/* Mobile Nav */}
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <IoMenu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            aria-describedby={undefined}
            className="w-[300px] sm:w-[360px] bg-background/95 backdrop-blur-md border-l border-border/50"
          >
            <div className="hidden ">
              <DialogTitle>Menu</DialogTitle>
            </div>

            <nav className="flex flex-col mt-8 space-y-1">
              {NavMenu.map((item) => (
                <MobileNavItem key={item.name} item={item} />
              ))}
              <MobileNavLinks />
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
