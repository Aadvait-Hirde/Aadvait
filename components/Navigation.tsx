"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "about" },
  { href: "/work", label: "work" },
  { href: "/experience", label: "experience" },
  { href: "/research", label: "research" },
  { href: "/projects", label: "projects" },
  { href: "/contact", label: "contact" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-gray-100">
      <nav
        aria-label="Primary"
        className="max-w-3xl mx-auto px-5 sm:px-8 py-5 sm:py-6"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-10 md:gap-x-14 text-sm">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`py-1 transition-colors ${
                  isActive
                    ? "text-gray-900 font-medium underline decoration-gray-900 underline-offset-[6px]"
                    : "text-gray-500 hover:text-gray-900 no-underline"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
