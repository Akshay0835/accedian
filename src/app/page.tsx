"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Partnerships from "@/components/Partnerships";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import WhoShouldJoin from "@/components/WhoShouldJoin";
import CatFramework from "@/components/CatFramework";
import CourseSegmentation from "@/components/CourseSegmentation";
import ROICalculator from "@/components/ROICalculator";
import FaqSection from "@/components/FaqSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <Header onEnquireClick={handleOpenModal} />
      
      <main className="flex-1">
        <Hero onEnquireClick={handleOpenModal} />
        <Stats />
        <Partnerships />
        <AccredianEdge />
        <DomainExpertise onEnquireClick={handleOpenModal} />
        <WhoShouldJoin />
        <CatFramework />
        <CourseSegmentation onEnquireClick={handleOpenModal} />
        <ROICalculator onEnquireClick={handleOpenModal} />
        <FaqSection />
        <Testimonials />
      </main>

      <Footer />

      <EnquiryModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
