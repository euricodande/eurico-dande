"use client"
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {useEffect, useState} from "react";

export default function Home() {

    const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Eurico Dande",
        jobTitle: "Software Developer",
        description:
            "Software developer focused on web development, mobile development, software design, and UI/UX design.",
        url: "https://eurico-dande.vercel.app/",
        image: "https://eurico-dande.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fprofile-img.2f3g59mos18" +
            "sq.jpeg&w=3840&q=75",
        alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Namibia University of Science and Technology",
            sameAs: "https://www.nust.na",
        },
        knowsAbout: [
            "Web Development",
            "Mobile Development",
            "Software Design",
            "UI/UX Design",
            "React",
            "Next.js",
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "Docker",
        ],
        sameAs: [
            "https://github.com/euricodande",
            "https://www.linkedin.com/in/eurico-dande-22237223b",
        ],
    };

  return (
   <>
       <script
           type="application/ld+json"
           dangerouslySetInnerHTML={{
               __html: JSON.stringify(personJsonLd),
           }}
       />
       <Navbar />
       <Header />
       <About />
       <Services />
       <Work />
       <Contact />
       <Footer />
   </>
  );
}
