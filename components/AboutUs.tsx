"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutUs = () => {
  const { t } = useLanguage();

  const handleCallNow = () => {
    window.open("tel:+8801717008561", "_self");
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t("aboutUsTitle")}
          </h2>
          <p className="text-xl text-blue-600 font-semibold mb-8">
            {t("aboutUsSubtitle")}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              {t("aboutUsText1")}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              {t("aboutUsText2")}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              {t("aboutUsText3")}
            </p>

            {/* Call to Action Button */}
            <div className="mt-8">
              <button
                onClick={handleCallNow}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                {t("callForConsultation")}
              </button>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg shadow-lg overflow-hidden">
              <div className="aspect-w-4 aspect-h-3 bg-gradient-to-br from-blue-200 to-blue-300 flex items-center justify-center min-h-[400px]">
                <div className="text-center text-blue-600">
                  <svg
                    className="w-24 h-24 mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-lg font-medium opacity-70">
                    Company Image
                  </p>
                  <p className="text-sm opacity-50">
                    Replace with actual photo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
