'use client'

import { Spotlight } from "../components/ui/Spotlight";
import Navbar from "../components/Navbar";
import Image from "next/image";
import Link from "next/link";
import SliderOne from "../components/ui/slider";
import WebsiteDesign from "./website-design";
import GraphicDesign from "./graphic-design";
import DigitalMarketing from "./digital-marketing";
import Brands from "./brands";
import Services from "./services";
import FAQ from "./faq";
import { useRef } from "react";

export default function Home() {

  const websiteDesignRef = useRef<HTMLDivElement>(null);
  const graphicDesignRef = useRef<HTMLDivElement>(null);
  const digitalMarketingRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  const scrollToGraphicDesign = () => {
    graphicDesignRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToWebsiteDesign = () => {
    websiteDesignRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToBrands = () => {
    brandsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Function to scroll to Services section
  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToDigitalMarketing = () => {
    digitalMarketingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
  <Navbar
    scrollToWebsiteDesign={scrollToWebsiteDesign}
        scrollToGraphicDesign={scrollToGraphicDesign}
        scrollToBrands={scrollToBrands}
        scrollToServices={scrollToServices}
        scrollToDigitalMarketing={scrollToDigitalMarketing}
  />
  <Spotlight className=" md:flex left-80" fill="white" />

<div className="p-4 mx-auto relative z-10 w-full pt-10 md:pt-20 px-2">
  <div className="text-4xl pb-5 md:text-7xl px-6 text-center text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
<h1>Create, grow and<br/>scale your business</h1>
  </div>
<p className="mt-4 font-normal max-w-lg mx-auto px-4 text-lg md:text-2xl text-center text-slate-300">
  Custom tailored solutions for your business. We are a team of creatives who are excited to help you grow your business.
</p>

<Link className="cursor-pointer flex items-center justify-center border rounded-full w-48 p-2 mx-auto my-6 text-white" href="/book">
  Book a Call
</Link>

<div className="w-full pt-20">
<SliderOne />

<div ref={websiteDesignRef}>
<WebsiteDesign />
</div>

<div ref={graphicDesignRef}><GraphicDesign /></div>

<div ref={digitalMarketingRef}><DigitalMarketing /></div>

<div ref={brandsRef}><Brands /></div>

<div ref={servicesRef}><Services /></div>


<FAQ />

</div>

</div>

</div>

  );
}




