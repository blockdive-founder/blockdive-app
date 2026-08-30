"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const scrollToWaitlist = () => {
    const section = document.getElementById("waitlist-section");
    const input = document.getElementById("waitlist-email") as HTMLInputElement;
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => input?.focus(), 500);
    }
  };

  const scrollToPreview = () => {
    const section = document.getElementById("pro-preview-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        {/* Brand Logo & Name (Top Left) */}
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <Image
            src="/logo.png"
            alt="Blockdive Logo"
            width={28}
            height={28}
            className="rounded-md"
            priority
          />
          <span className="text-base font-bold tracking-tight">BLOCKDIVE</span>
        </Link>

        {/* Action CTAs (Top Right) */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs font-medium text-muted-foreground hover:text-foreground hidden sm:inline-flex"
            onClick={scrollToPreview}
          >
            Pro Beta
          </Button>
          <Button
            size="sm"
            className="text-xs font-medium"
            onClick={scrollToWaitlist}
          >
            Join Waitlist
          </Button>
        </div>
      </div>
    </header>
  );
}