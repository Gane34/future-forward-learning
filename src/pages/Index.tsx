import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FounderBatchBanner from "@/components/FounderBatchBanner";
import ProgramsSection from "@/components/ProgramsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowWeTeach from "@/components/HowWeTeach";
import ClassroomGallery from "@/components/ClassroomGallery";
import StudentsGain from "@/components/StudentsGain";
import ParentTestimonials from "@/components/ParentTestimonials";
import AchievementsBanner from "@/components/AchievementsBanner";
import AdmissionsSection from "@/components/AdmissionsSection";
import ContactSection from "@/components/ContactSection";
import ScrollingTicker from "@/components/ScrollingTicker";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://mvrairoboticsacademy.com/#organization",
        "name": "MVR AI Robotics Academy",
        "alternateName": ["MMK AI Solutions", "MVR AI & Robotics Academy"],
        "description": "Future-ready AI, robotics, and coding education for school children aged 8–16 in Hyderabad, Narsaraopet, Khammam, Telangana, India.",
        "url": "https://mvrairoboticsacademy.com",
        "logo": "https://mvrairoboticsacademy.com/favicon.png",
        "image": "https://mvrairoboticsacademy.com/og-image.jpg",
        "telephone": "+91-9502952770",
        "email": "muggu@mmkaisolutions.com",
        "founder": {
          "@type": "Person",
          "name": "Muggu Murali Krishna",
          "honorificSuffix": "PhD"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Wyra",
          "addressLocality": "Khammam",
          "addressRegion": "Telangana",
          "postalCode": "507165",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "17.1767",
          "longitude": "80.3649"
        },
        "areaServed": ["Hyderabad", "Narsaraopet", "Khammam", "Telangana", "Andhra Pradesh", "India"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "AI & Robotics Programs",
          "itemListElement": [
            {
              "@type": "Course",
              "name": "Level 0 – AI & Coding Foundation",
              "description": "Beginner program covering AI concepts, block-based coding, and basic robotics for children with no prior experience.",
              "provider": { "@type": "Organization", "name": "MVR AI Robotics Academy" },
              "educationalLevel": "Beginner",
              "teaches": ["Artificial Intelligence", "Block-based Coding", "Basic Robotics"]
            },
            {
              "@type": "Course",
              "name": "Level 1 – Robotics & Automation",
              "description": "Intermediate program with autonomous robots, sensor integration, Python for robotics, and hands-on engineering.",
              "provider": { "@type": "Organization", "name": "MVR AI Robotics Academy" },
              "educationalLevel": "Intermediate",
              "teaches": ["Robotics", "Python", "Sensors", "Automation"]
            },
            {
              "@type": "Course",
              "name": "Junior AI Innovator Internship",
              "description": "School student internship program in AI, Robotics, Coding and Innovation under Dr. Murali Krishna.",
              "provider": { "@type": "Organization", "name": "MVR AI Robotics Academy" },
              "educationalLevel": "Beginner to Intermediate",
              "teaches": ["AI Basics", "Robotics", "Coding", "Innovation Projects"]
            }
          ]
        },
        "sameAs": ["https://mvrairoboticsacademy.com"]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What age group does MVR AI & Robotics Academy teach?",
            "acceptedAnswer": { "@type": "Answer", "text": "MVR AI & Robotics Academy teaches children aged 8 to 16 years. Programs range from AI Little Champions (age 6–10) to Level 0 Robotics and Computer Future Skills." }
          },
          {
            "@type": "Question",
            "name": "Where is MVR AI & Robotics Academy located?",
            "acceptedAnswer": { "@type": "Answer", "text": "MVR AI & Robotics Academy operates in Hyderabad, Narsaraopet (Andhra Pradesh), and Wyra, Khammam (Telangana). Contact: +91 9502952770." }
          },
          {
            "@type": "Question",
            "name": "What courses does MVR AI & Robotics Academy offer?",
            "acceptedAnswer": { "@type": "Answer", "text": "We offer AI Fundamentals, Coding & Logic (Scratch to Python), Robotics engineering, Innovation Lab projects, and a Junior AI Innovator Internship for school students." }
          },
          {
            "@type": "Question",
            "name": "Who founded MVR AI & Robotics Academy?",
            "acceptedAnswer": { "@type": "Answer", "text": "MVR AI & Robotics Academy was founded by Dr. Muggu Murali Krishna (PhD), a researcher and educator dedicated to bringing AI and robotics education to children in rural India." }
          },
          {
            "@type": "Question",
            "name": "Does MVR AI & Robotics Academy have classes in Hyderabad?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. MVR AI & Robotics Academy serves students in Hyderabad, Narsaraopet, and Telangana. We offer both in-person and online AI, Robotics, and Coding classes for children aged 8–16. Contact us at +91 9502952770 for batch details." }
          },
          {
            "@type": "Question",
            "name": "How can I enroll my child at MVR AI & Robotics Academy?",
            "acceptedAnswer": { "@type": "Answer", "text": "visit mvrairoboticsacademy.com/get-started to fill the enrollment form, or call us at +91 9502952770 or email muggu@mmkaisolutions.com." }
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://mvrairoboticsacademy.com/#website",
        "url": "https://mvrairoboticsacademy.com",
        "name": "MVR AI Robotics Academy – MMK AI Solutions",
        "description": "AI, Robotics and Coding education for school children in Khammam, Telangana.",
        "publisher": { "@id": "https://mvrairoboticsacademy.com/#organization" }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-secondary/30">
      <SEO
        title="MVR AI & Robotics Academy — AI, Robotics & Coding for Children | Hyderabad, Telangana"
        description="MVR AI Robotics Academy offers AI, Robotics, and Coding programs for school children aged 8–16 in Hyderabad, Narsaraopet & Telangana. Hands-on learning led by Dr. Murali Krishna (PhD). Book a Free Demo!"
        keywords="AI academy Hyderabad, robotics classes kids Hyderabad, coding classes children Hyderabad, AI robotics academy Hyderabad, STEM education Hyderabad, AI courses Narsaraopet, robotics kids Telangana, MVR AI Robotics Academy, MMK AI Solutions, Dr Murali Krishna, AI coding classes near me Hyderabad, kids robotics Hyderabad"
        ogUrl="https://mvrairoboticsacademy.com/"
        canonicalUrl="https://mvrairoboticsacademy.com/"
        structuredData={structuredData}
      />
      <ScrollingTicker />
      <Navbar />
      <main>
        <Hero />
        <FounderBatchBanner />
        <ProgramsSection />
        <WhyChooseUs />
        <HowWeTeach />
        <ClassroomGallery />
        <StudentsGain />
        <ParentTestimonials />
        <AchievementsBanner />
        <AdmissionsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
