"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { signOut, useSession } from "@/lib/auth-client";
import { router } from "better-auth/api";
import { useRouter } from "next/navigation";

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export default function HireLoopNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  // console.log("session Data",session,"is pending",isPending);
  const user = session?.user;
  console.log("USER:", user);
  const router = useRouter();
  const handelSignOut = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in"); // redirect to login page
        },
      },
    });
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#141414] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center select-none shrink-0">
          <span className="text-2xl font-extrabold tracking-tight leading-none">
            <span className="text-[#3B9EFF]">hire</span>
            <span className="text-[#3B9EFF]">l</span>
            <span className="inline-flex items-center align-middle">
              <svg
                width="34"
                height="20"
                viewBox="0 0 36 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="inline-block"
              >
                <circle cx="11" cy="11" r="9" fill="#FF6B2B" />
                <circle cx="11" cy="11" r="5" fill="#141414" />
                <circle cx="25" cy="11" r="9" fill="#3B6EFF" />
                <circle cx="25" cy="11" r="5" fill="#141414" />
                <path
                  d="M11 11 Q18 5 25 11"
                  stroke="#FF6B2B"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-[#3B9EFF]">p</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden sm:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="h-5 w-px bg-white/20" />
          {user ? (
            <>
              Hi, {user.name}!
              <Button onClick={handelSignOut} variant="danger">
                Sign Out
              </Button>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="text-sm font-semibold text-[#7C6FF7] hover:text-[#9D94FF] transition-colors duration-200 px-2"
            >
              Sign In
            </Link>
          )}

          <Link href="/sign-up">
            <Button
              size="sm"
              className="bg-[#6C63FF] hover:bg-[#7C75FF] text-white font-semibold text-sm rounded-xl px-5 shadow-lg shadow-[#6C63FF]/20"
            >
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] rounded-lg hover:bg-white/5 transition-colors"
        >
          <span
            className={`block h-0.5 w-5 bg-white rounded transition-transform duration-300 origin-center ${
              isMenuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-white rounded transition-opacity duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-white rounded transition-transform duration-300 origin-center ${
              isMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-[#1A1A1A] border-t border-white/5`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-medium text-gray-300 hover:text-white border-b border-white/5 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              Hi, {user.name}!
              <Button onClick={handelSignOut} variant="danger">
                Sign Out
              </Button>
            </>
          ) : (
            <Link
              href="/sign-in"
              onClick={() => setIsMenuOpen(false)}
              className="py-3 text-sm font-semibold text-[#7C6FF7] hover:text-[#9D94FF] transition-colors duration-200"
            >
              Sign In
            </Link>
          )}
          <Link
            href="/sign-up"
            onClick={() => setIsMenuOpen(false)}
            className="block mt-2"
          >
            <Button
              fullWidth
              className="bg-[#6C63FF] text-white font-semibold rounded-xl py-3"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
