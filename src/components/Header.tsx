"use client";

import { useState, useEffect } from "react";
import LinkButton from "@/components/ui/link-button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "#resources", label: "Resources" },
    { href: "/#contact", label: "Contact" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="text-2xl md:text-3xl font-bold">
              <span className={`${isScrolled ? "text-foreground hover:opacity-90" : "text-gray-300 group-hover:text-white"} transition-colors duration-200`}>NeuTech</span>
              <span className={`${isScrolled ? "text-foreground hover:opacity-90" : "text-gray-300 group-hover:text-white"} transition-colors duration-200 ml-1`}>Africa</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${isScrolled ? "text-foreground hover:opacity-90" : "text-gray-300 hover:text-white"} transition-colors duration-200 font-medium`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <LinkButton href="/#contact" size="lg" className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </LinkButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 bg-background/95 backdrop-blur-md rounded-lg mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${isScrolled ? "block px-4 py-3 text-foreground hover:opacity-90" : "block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10"} transition-colors duration-200`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 py-3">
              <LinkButton href="/#contact" className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setIsMobileMenuOpen(false)}>
                Get Started
              </LinkButton>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
