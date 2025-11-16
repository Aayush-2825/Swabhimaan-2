"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Phone, Info } from "lucide-react";
import './globals.css'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-6 text-center">
      {/* Header / Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-lg">S</span>
        </div>
        <div className="text-left">
          <h1 className="font-bold text-2xl text-foreground">Swabhimaan</h1>
          <p className="text-sm text-muted-foreground">Transforming Tribal Livelihoods</p>
        </div>
      </div>

      {/* Error Info */}
      <h2 className="text-5xl font-extrabold text-primary mb-2">404</h2>
      <p className="text-lg font-semibold text-foreground">Page Not Found</p>
      <p className="max-w-md text-muted-foreground mt-3">
        The page you are looking for does not exist or has been moved.
        <br />
        Please use the links below to continue exploring the Swabhimaan platform.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button asChild variant="default" className="bg-primary hover:bg-primary/90">
          <Link href="/">
            <Home className="w-4 h-4 mr-2" />
            Back to Homepage
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/about/swabhimaan">
            <Info className="w-4 h-4 mr-2" />
            About Us
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/connect">
            <Phone className="w-4 h-4 mr-2" />
            Contact
          </Link>
        </Button>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Swabhimaan | Supported by Govt. of India & Institutional Partners
      </footer>
    </main>
  );
}