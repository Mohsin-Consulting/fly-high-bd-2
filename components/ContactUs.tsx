"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactUs() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t("contactUsTitle")}
          </h2>
          <p className="text-xl text-blue-600 font-medium max-w-3xl mx-auto">
            {t("contactUsSubtitle")}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex items-center justify-center">
                <svg
                  className="w-full h-full object-cover"
                  viewBox="0 0 800 600"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="bgGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "#3B82F6", stopOpacity: 1 }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "#1E40AF", stopOpacity: 1 }}
                      />
                    </linearGradient>
                  </defs>

                  {/* Background */}
                  <rect width="800" height="600" fill="url(#bgGrad)" />

                  {/* Office Building */}
                  <rect
                    x="200"
                    y="200"
                    width="400"
                    height="350"
                    fill="#E5E7EB"
                    stroke="#9CA3AF"
                    strokeWidth="2"
                  />
                  <rect
                    x="220"
                    y="220"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="300"
                    y="220"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="380"
                    y="220"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="460"
                    y="220"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="540"
                    y="220"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />

                  <rect
                    x="220"
                    y="320"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="300"
                    y="320"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="380"
                    y="320"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="460"
                    y="320"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="540"
                    y="320"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />

                  <rect
                    x="220"
                    y="420"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="300"
                    y="420"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="380"
                    y="420"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="460"
                    y="420"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />
                  <rect
                    x="540"
                    y="420"
                    width="60"
                    height="80"
                    fill="#60A5FA"
                    opacity="0.8"
                  />

                  {/* Door */}
                  <rect x="380" y="480" width="40" height="70" fill="#374151" />

                  {/* People silhouettes */}
                  <g transform="translate(100,450)">
                    <circle cx="20" cy="20" r="8" fill="white" opacity="0.9" />
                    <rect
                      x="15"
                      y="28"
                      width="10"
                      height="25"
                      fill="white"
                      opacity="0.9"
                    />
                    <rect
                      x="12"
                      y="35"
                      width="6"
                      height="15"
                      fill="white"
                      opacity="0.9"
                    />
                    <rect
                      x="22"
                      y="35"
                      width="6"
                      height="15"
                      fill="white"
                      opacity="0.9"
                    />
                  </g>

                  <g transform="translate(650,460)">
                    <circle cx="20" cy="20" r="8" fill="white" opacity="0.9" />
                    <rect
                      x="15"
                      y="28"
                      width="10"
                      height="25"
                      fill="white"
                      opacity="0.9"
                    />
                    <rect
                      x="12"
                      y="35"
                      width="6"
                      height="15"
                      fill="white"
                      opacity="0.9"
                    />
                    <rect
                      x="22"
                      y="35"
                      width="6"
                      height="15"
                      fill="white"
                      opacity="0.9"
                    />
                  </g>

                  {/* Clouds */}
                  <ellipse
                    cx="150"
                    cy="100"
                    rx="40"
                    ry="20"
                    fill="white"
                    opacity="0.7"
                  />
                  <ellipse
                    cx="130"
                    cy="90"
                    rx="25"
                    ry="12"
                    fill="white"
                    opacity="0.7"
                  />
                  <ellipse
                    cx="170"
                    cy="90"
                    rx="20"
                    ry="10"
                    fill="white"
                    opacity="0.7"
                  />

                  <ellipse
                    cx="650"
                    cy="80"
                    rx="50"
                    ry="25"
                    fill="white"
                    opacity="0.6"
                  />
                  <ellipse
                    cx="625"
                    cy="70"
                    rx="30"
                    ry="15"
                    fill="white"
                    opacity="0.6"
                  />
                  <ellipse
                    cx="675"
                    cy="70"
                    rx="25"
                    ry="12"
                    fill="white"
                    opacity="0.6"
                  />

                  {/* Contact Icons */}
                  <g transform="translate(350,100)">
                    <circle cx="50" cy="50" r="30" fill="white" opacity="0.9" />
                    <path
                      d="M35,45 L50,35 L65,45 L65,60 L35,60 Z"
                      fill="#3B82F6"
                      strokeWidth="2"
                    />
                    <path
                      d="M35,45 L50,55 L65,45"
                      stroke="#3B82F6"
                      strokeWidth="2"
                      fill="none"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* Floating Contact Info Cards */}
            <div className="absolute -bottom-6 left-0 md:-left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    +880 1717 008561
                  </p>
                  <p className="text-xs text-gray-500">Available 24/7</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 right-0 md:-right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    info@smglobaledu.com
                  </p>
                  <p className="text-xs text-gray-500">Send us an email</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {t("contactFormName")}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t("contactFormNamePlaceholder")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {t("contactFormEmail")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t("contactFormEmailPlaceholder")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              {/* Phone Field */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {t("contactFormPhone")}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={t("contactFormPhonePlaceholder")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              {/* Subject Field */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {t("contactFormSubject")}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder={t("contactFormSubjectPlaceholder")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {t("contactFormMessage")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={t("contactFormMessagePlaceholder")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer"
              >
                {t("contactFormSubmit")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
