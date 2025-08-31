"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const WorkCountries = () => {
  const { t } = useLanguage();

  const countries = [
    {
      nameKey: "countryJapan",
      flag: "🇯🇵",
      href: "/work/japan",
    },
    {
      nameKey: "countryMalaysia",
      flag: "🇲🇾",
      href: "/work/malaysia",
    },
    {
      nameKey: "countryItaly",
      flag: "🇮🇹",
      href: "/work/italy",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t("workCountriesTitle")}
          </h2>
          <p className="text-xl text-blue-600 font-medium">
            {t("workCountriesSubtitle")}
          </p>
        </div>

        {/* Countries Grid - 3 countries in a row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {countries.map((country, index) => (
            <a
              key={index}
              href={country.href}
              className="group flex flex-col items-center p-6 rounded-lg transition-all duration-300 cursor-pointer"
            >
              {/* Flag Circle Container */}
              <div className="relative mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <span className="text-4xl transform transition-transform duration-300 group-hover:scale-110">
                    {country.flag}
                  </span>
                </div>
              </div>

              {/* Country Name */}
              <h3 className="text-lg font-semibold text-gray-900 text-center group-hover:text-blue-600 transition-colors duration-300">
                {t(country.nameKey)}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkCountries;
