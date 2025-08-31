"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "bn";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const translations = {
  en: {
    // Navbar
    home: "Home",
    aboutUs: "About Us",
    services: "Services",
    studyDestinations: "Study Destinations",
    workDestinations: "Work Destinations",
    gallery: "Gallery",
    blog: "Blog",
    contact: "Contact",
    studyInUSA: "Study in USA",
    studyInUK: "Study in UK",
    studyInJapan: "Study in Japan",
    studyInItaly: "Study in Italy",
    studyInCanada: "Study in Canada",
    studyInMalaysia: "Study in Malaysia",
    workInJapan: "Work in Japan",
    workInMalaysia: "Work in Malaysia",
    workInItaly: "Work in Italy",

    // Hero Section
    heroTitle1: "Your Gateway to Global Education",
    heroTitle2: "Build Your Career Abroad",
    heroTitle3: "Expert Guidance for Your Future",
    heroSubtitle1:
      "We help you achieve your dreams of studying in top universities worldwide",
    heroSubtitle2:
      "Discover exciting work opportunities in leading international companies",
    heroSubtitle3:
      "Professional consultation services for education and career abroad",
    bookConsultation: "Book a FREE Consultation",
    callNow: "Call Now",

    // About Us
    aboutUsTitle: "About Fly High BD",
    aboutUsSubtitle: "Your Trusted Partner for Global Education & Career",
    aboutUsText1:
      "Fly High BD is a leading education and career consultancy firm based in Dhaka, Bangladesh. We specialize in helping students and professionals achieve their dreams of studying and working abroad.",
    aboutUsText2:
      "With years of experience and a dedicated team of experts, we provide comprehensive guidance for university admissions, visa processing, and career opportunities in top destinations worldwide.",
    aboutUsText3:
      "Our mission is to bridge the gap between local talent and global opportunities, ensuring every client receives personalized support throughout their journey.",
    callForConsultation: "Call Now for FREE Consultation",

    // Testimonial Gallery
    testimonialGalleryTitle: "Student Success Stories",
    testimonialGallerySubtitle:
      "See our students achieving their dreams worldwide",

    // Our Services
    ourServicesTitle: "Our Services",
    ourServicesSubtitle:
      "Comprehensive support for your international education journey",
    freeConsultationTitle: "Free Consultation",
    freeConsultationDesc:
      "Get expert guidance on educational requirements, financial planning, and destination selection tailored to your goals.",
    applicationProcessingTitle: "Application Processing",
    applicationProcessingDesc:
      "We handle your entire application process using our established connections with universities and institutions worldwide.",
    visaCounselingTitle: "Visa Counseling",
    visaCounselingDesc:
      "Complete visa guidance including documentation, interview preparation, and expense planning for successful approval.",
    travelAccommodationTitle: "Travel & Accommodation",
    travelAccommodationDesc:
      "Post-approval support for travel arrangements and accommodation through our trusted contacts in destination countries.",
    whyChooseUs: "Why Choose Us?",
    expertGuidance: "Expert Guidance",
    expertGuidanceDesc: "Professional consultation from experienced advisors",
    provenSuccess: "Proven Success",
    provenSuccessDesc: "High success rate in visa approvals and admissions",
    personalizedService: "Personalized Service",
    personalizedServiceDesc:
      "Tailored solutions for each client's unique needs",

    // Study Countries
    studyCountriesTitle: "Countries To Study In",
    studyCountriesSubtitle: "Explore top study destinations worldwide",
    countryUSA: "United States",
    countryUK: "United Kingdom",
    countryJapan: "Japan",
    countryItaly: "Italy",
    countryCanada: "Canada",
    countryMalaysia: "Malaysia",

    // Work Countries
    workCountriesTitle: "Countries To Work In",
    workCountriesSubtitle: "Explore top work destinations worldwide",

    // Parallax Motivation
    parallaxMotivationTitle: "Your Dreams Have No Borders",
    parallaxMotivationSubtitle:
      "Take the first step towards your international future today",

    // Contact Us
    contactUsTitle: "Get In Touch",
    contactUsSubtitle:
      "Ready to start your journey? Contact us today for personalized guidance",
    contactFormName: "Full Name",
    contactFormEmail: "Email Address",
    contactFormPhone: "Phone Number",
    contactFormSubject: "Subject",
    contactFormMessage: "Your Message",
    contactFormSubmit: "Send Message",
    contactFormNamePlaceholder: "Enter your full name",
    contactFormEmailPlaceholder: "Enter your email address",
    contactFormPhonePlaceholder: "Enter your phone number",
    contactFormSubjectPlaceholder: "What can we help you with?",
    contactFormMessagePlaceholder:
      "Tell us about your study/work abroad goals...",

    // Visit Office
    visitOfficeTitle: "Visit Our Office",
    visitOfficeSubtitle:
      "Come meet our expert team in person for detailed consultation",
    officeAddress: "Level#09, Haque Chamber, 89/2, West Panthapath, Dhaka 1215",
    officeHours: "Office Hours",
    officeHoursTime: "Sunday - Thursday: 9:00 AM - 6:00 PM",
    officeHoursFriday: "Friday: 9:00 AM - 5:00 PM",
    officeHoursSaturday: "Saturday: 10:00 AM - 4:00 PM",
    getDirections: "Get Directions",

    // Footer
    companyName: "Fly High BD",
    address: "Level#09, Haque Chamber, 89/2, West Panthapath, Dhaka 1215",
    quickLinks: "Quick Links",
    followUs: "Follow Us",
    contactInfo: "Contact Information",
    studyAbroad: "Study Abroad",
    workAbroad: "Work Abroad",
    allRightsReserved: "All rights reserved.",
  },
  bn: {
    // Navbar
    home: "হোম",
    aboutUs: "আমাদের সম্পর্কে",
    services: "সেবাসমূহ",
    studyDestinations: "অধ্যয়নের গন্তব্য",
    workDestinations: "কর্মক্ষেত্রের গন্তব্য",
    gallery: "গ্যালারি",
    blog: "ব্লগ",
    contact: "যোগাযোগ",
    studyInUSA: "যুক্তরাষ্ট্রে অধ্যয়ন",
    studyInUK: "যুক্তরাজ্যে অধ্যয়ন",
    studyInJapan: "জাপানে অধ্যয়ন",
    studyInItaly: "ইতালিতে অধ্যয়ন",
    studyInCanada: "কানাডায় অধ্যয়ন",
    studyInMalaysia: "মালয়েশিয়ায় অধ্যয়ন",
    workInJapan: "জাপানে কাজ",
    workInMalaysia: "মালয়েশিয়ায় কাজ",
    workInItaly: "ইতালিতে কাজ",

    // Hero Section
    heroTitle1: "বিশ্বব্যাপী শিক্ষার প্রবেশদ্বার",
    heroTitle2: "বিদেশে আপনার ক্যারিয়ার গড়ুন",
    heroTitle3: "আপনার ভবিষ্যতের জন্য বিশেষজ্ঞ পরামর্শ",
    heroSubtitle1:
      "আমরা আপনাকে বিশ্বের শীর্ষ বিশ্ববিদ্যালয়ে অধ্যয়নের স্বপ্ন পূরণে সাহায্য করি",
    heroSubtitle2:
      "আন্তর্জাতিক শীর্ষ কোম্পানিগুলিতে উত্তেজনাপূর্ণ কাজের সুযোগ আবিষ্কার করুন",
    heroSubtitle3: "বিদেশে শিক্ষা ও ক্যারিয়ারের জন্য পেশাদার পরামর্শ সেবা",
    bookConsultation: "বিনামূল্যে পরামর্শ বুক করুন",
    callNow: "এখনই কল করুন",

    // About Us
    aboutUsTitle: "ফ্লাই হাই বিডি সম্পর্কে",
    aboutUsSubtitle:
      "বিশ্বব্যাপী শিক্ষা ও ক্যারিয়ারের জন্য আপনার বিশ্বস্ত অংশীদার",
    aboutUsText1:
      "ফ্লাই হাই বিডি ঢাকা, বাংলাদেশ ভিত্তিক একটি অগ্রণী শিক্ষা ও ক্যারিয়ার পরামর্শক প্রতিষ্ঠান। আমরা শিক্ষার্থী ও পেশাদারদের বিদেশে অধ্যয়ন ও কাজের স্বপ্ন পূরণে বিশেষজ্ঞ সেবা প্রদান করি।",
    aboutUsText2:
      "বছরের পর বছরের অভিজ্ঞতা এবং বিশেষজ্ঞদের একটি নিবেদিত দল নিয়ে, আমরা বিশ্বব্যাপী শীর্ষ গন্তব্যে বিশ্ববিদ্যালয় ভর্তি, ভিসা প্রক্রিয়াকরণ এবং ক্যারিয়ারের সুযোগের জন্য ব্যাপক নির্দেশনা প্রদান করি।",
    aboutUsText3:
      "আমাদের লক্ষ্য হল স্থানীয় প্রতিভা এবং বৈশ্বিক সুযোগের মধ্যে সেতুবন্ধন তৈরি করা, নিশ্চিত করা যে প্রতিটি ক্লায়েন্ট তাদের যাত্রা জুড়ে ব্যক্তিগতকৃত সহায়তা পায়।",
    callForConsultation: "বিনামূল্যে পরামর্শের জন্য এখনই কল করুন",

    // Testimonial Gallery
    testimonialGalleryTitle: "ছাত্রদের সাফল্যের গল্প",
    testimonialGallerySubtitle: "বিশ্বব্যাপী আমাদের ছাত্রদের স্বপ্ন পূরণ দেখুন",

    // Our Services
    ourServicesTitle: "আমাদের সেবাসমূহ",
    ourServicesSubtitle: "আপনার আন্তর্জাতিক শিক্ষা যাত্রার জন্য ব্যাপক সহায়তা",
    freeConsultationTitle: "বিনামূল্যে পরামর্শ",
    freeConsultationDesc:
      "আপনার লক্ষ্য অনুযায়ী শিক্ষাগত প্রয়োজনীয়তা, আর্থিক পরিকল্পনা এবং গন্তব্য নির্বাচনে বিশেষজ্ঞ পরামর্শ পান।",
    applicationProcessingTitle: "আবেদন প্রক্রিয়াকরণ",
    applicationProcessingDesc:
      "বিশ্ববিদ্যালয় এবং প্রতিষ্ঠানের সাথে আমাদের প্রতিষ্ঠিত সংযোগ ব্যবহার করে আমরা আপনার সম্পূর্ণ আবেদন প্রক্রিয়া পরিচালনা করি।",
    visaCounselingTitle: "ভিসা পরামর্শ",
    visaCounselingDesc:
      "সফল অনুমোদনের জন্য নথিপত্র, ইন্টারভিউ প্রস্তুতি এবং খরচ পরিকল্পনা সহ সম্পূর্ণ ভিসা নির্দেশনা।",
    travelAccommodationTitle: "ভ্রমণ ও বাসস্থান",
    travelAccommodationDesc:
      "গন্তব্য দেশে আমাদের বিশ্বস্ত যোগাযোগের মাধ্যমে ভ্রমণ ব্যবস্থা এবং বাসস্থানের জন্য অনুমোদন-পরবর্তী সহায়তা।",
    whyChooseUs: "কেন আমাদের বেছে নেবেন?",
    expertGuidance: "বিশেষজ্ঞ পরামর্শ",
    expertGuidanceDesc: "অভিজ্ঞ পরামর্শদাতাদের কাছ থেকে পেশাদার পরামর্শ",
    provenSuccess: "প্রমাণিত সাফল্য",
    provenSuccessDesc: "ভিসা অনুমোদন এবং ভর্তিতে উচ্চ সাফল্যের হার",
    personalizedService: "ব্যক্তিগতকৃত সেবা",
    personalizedServiceDesc:
      "প্রতিটি ক্লায়েন্টের অনন্য প্রয়োজনের জন্য কাস্টমাইজড সমাধান",

    // Study Countries
    studyCountriesTitle: "অধ্যয়নের দেশসমূহ",
    studyCountriesSubtitle:
      "বিশ্বব্যাপী শীর্ষ অধ্যয়নের গন্তব্যগুলি অন্বেষণ করুন",
    countryUSA: "যুক্তরাষ্ট্র",
    countryUK: "যুক্তরাজ্য",
    countryJapan: "জাপান",
    countryItaly: "ইতালি",
    countryCanada: "কানাডা",
    countryMalaysia: "মালয়েশিয়া",

    // Work Countries
    workCountriesTitle: "কর্মক্ষেত্রের দেশসমূহ",
    workCountriesSubtitle:
      "বিশ্বব্যাপী শীর্ষ কর্মক্ষেত্রের গন্তব্যগুলি অন্বেষণ করুন",

    // Parallax Motivation
    parallaxMotivationTitle: "আপনার স্বপ্নের কোনো সীমা নেই",
    parallaxMotivationSubtitle:
      "আজই আপনার আন্তর্জাতিক ভবিষ্যতের দিকে প্রথম পদক্ষেপ নিন",

    // Contact Us
    contactUsTitle: "যোগাযোগ করুন",
    contactUsSubtitle:
      "আপনার যাত্রা শুরু করতে প্রস্তুত? ব্যক্তিগত নির্দেশনার জন্য আজই আমাদের সাথে যোগাযোগ করুন",
    contactFormName: "পূর্ণ নাম",
    contactFormEmail: "ইমেইল ঠিকানা",
    contactFormPhone: "ফোন নম্বর",
    contactFormSubject: "বিষয়",
    contactFormMessage: "আপনার বার্তা",
    contactFormSubmit: "বার্তা পাঠান",
    contactFormNamePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    contactFormEmailPlaceholder: "আপনার ইমেইল ঠিকানা লিখুন",
    contactFormPhonePlaceholder: "আপনার ফোন নম্বর লিখুন",
    contactFormSubjectPlaceholder: "আমরা আপনাকে কীভাবে সাহায্য করতে পারি?",
    contactFormMessagePlaceholder:
      "আপনার পড়াশোনা/কাজের বিদেশে যাওয়ার লক্ষ্য সম্পর্কে বলুন...",

    // Visit Office
    visitOfficeTitle: "আমাদের অফিসে আসুন",
    visitOfficeSubtitle:
      "বিস্তারিত পরামর্শের জন্য আমাদের বিশেষজ্ঞ দলের সাথে ব্যক্তিগতভাবে দেখা করুন",
    officeAddress: "লেভেল#০৯, হক চেম্বার, ৮৯/২, পশ্চিম পান্থপথ, ঢাকা ১২১৫",
    officeHours: "অফিস সময়",
    officeHoursTime: "রবিবার - বৃহস্পতিবার: সকাল ৯:০০ - সন্ধ্যা ৬:০০",
    officeHoursFriday: "শুক্রবার: সকাল ৯:০০ - সন্ধ্যা ৫:০০",
    officeHoursSaturday: "শনিবার: সকাল ১০:০০ - বিকাল ৪:০০",
    getDirections: "দিকনির্দেশনা পান",

    // Footer
    companyName: "ফ্লাই হাই বিডি",
    address: "লেভেল#০৯, হক চেম্বার, ৮৯/২, পশ্চিম পান্থপথ, ঢাকা ১২১৫",
    quickLinks: "দ্রুত লিংক",
    followUs: "আমাদের ফলো করুন",
    contactInfo: "যোগাযোগের তথ্য",
    studyAbroad: "বিদেশে পড়াশোনা",
    workAbroad: "বিদেশে কাজ",
    allRightsReserved: "সকল অধিকার সংরক্ষিত।",
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("bn");

  const t = (key: string): string => {
    return (
      translations[language][key as keyof (typeof translations)["en"]] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
