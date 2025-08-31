"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const studyDestinations = [
    { key: "studyInUSA", href: "/study/usa" },
    { key: "studyInUK", href: "/study/uk" },
    { key: "studyInJapan", href: "/study/japan" },
    { key: "studyInItaly", href: "/study/italy" },
    { key: "studyInCanada", href: "/study/canada" },
    { key: "studyInMalaysia", href: "/study/malaysia" },
  ];

  const workDestinations = [
    { key: "workInJapan", href: "/work/japan" },
    { key: "workInMalaysia", href: "/work/malaysia" },
    { key: "workInItaly", href: "/work/italy" },
  ];

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50" ref={navRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-blue-600">
                {t("companyName")}
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a
                href="/about"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t("aboutUs")}
              </a>
              <a
                href="/services"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t("services")}
              </a>

              {/* Study Destinations Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("study")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  {t("studyDestinations")}
                  <svg
                    className="ml-1 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {activeDropdown === "study" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    {studyDestinations.map((destination) => (
                      <a
                        key={destination.key}
                        href={destination.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {t(destination.key)}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Work Destinations Dropdown */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("work")}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  {t("workDestinations")}
                  <svg
                    className="ml-1 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {activeDropdown === "work" && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    {workDestinations.map((destination) => (
                      <a
                        key={destination.key}
                        href={destination.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {t(destination.key)}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="/gallery"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t("gallery")}
              </a>
              <a
                href="/blog"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t("blog")}
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {t("contact")}
              </a>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  language === "en"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("bn")}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  language === "bn"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                বাং
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a
                href="/about"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {t("aboutUs")}
              </a>
              <a
                href="/services"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {t("services")}
              </a>

              {/* Mobile Study Destinations */}
              <div className="px-3 py-2">
                <div className="text-gray-700 font-medium mb-2">
                  {t("studyDestinations")}
                </div>
                <div className="pl-4 space-y-1">
                  {studyDestinations.map((destination) => (
                    <a
                      key={destination.key}
                      href={destination.href}
                      className="text-gray-600 hover:text-blue-600 block py-1 text-sm"
                    >
                      {t(destination.key)}
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile Work Destinations */}
              <div className="px-3 py-2">
                <div className="text-gray-700 font-medium mb-2">
                  {t("workDestinations")}
                </div>
                <div className="pl-4 space-y-1">
                  {workDestinations.map((destination) => (
                    <a
                      key={destination.key}
                      href={destination.href}
                      className="text-gray-600 hover:text-blue-600 block py-1 text-sm"
                    >
                      {t(destination.key)}
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="/gallery"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {t("gallery")}
              </a>
              <a
                href="/blog"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {t("blog")}
              </a>
              <a
                href="/contact"
                className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {t("contact")}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
