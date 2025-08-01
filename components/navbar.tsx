"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
// import Wallet from "./wallet";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import WalletDialogue from "./wallet-dialog/wallet-dialog";

const navigationItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Trade",
    href: "/trade",
  },
  {
    title: "Pool",
    href: "/pool",
  },
  {
    title: "Stake",
    href: "/stake",
  },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-yellow-500/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-2xl font-bold text-primary">
            Voltz
          </Link>
          <nav className="hidden md:flex space-x-6">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          <WalletDialogue />
        </div>

        <div className="md:hidden flex items-center space-x-2">
          <ThemeToggle />
          <WalletDialogue />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="ml-2"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-yellow-500/20">
          <nav className="container py-4">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="block py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
