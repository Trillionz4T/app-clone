import Image from "next/image";
import React from "react";

import { Lora } from "next/font/google";
import { cn } from "@/lib/utils";

const font = Lora({
  subsets: ["latin"],
  weight: ["400"],
});

const logos = [
  {
    image: "/images/brand1.jpeg",
  },
  {
    image: "/images/logo3.svg",
  },
  {
    image: "/images/logo1.svg",
  },
  {
    image: "/images/logo5.svg",
  },
  {
    image: "/images/brand2.jpeg",
  },
  {
    image: "/images/logo4.svg",
  },
];

const Brands = () => {
    return ( 
        <div>
            <div className="p-4   mx-auto relative z-10  w-full ">
        <div className="text-2xl py-15 md:text-7xl px-6 text-center text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-sky-100 bg-opacity-50">
          Powering the Brands That Lead<br />  
        </div>

        <p className="pb-15 md:text-2xl mt-4 text-lg font-normal  text-slate-300 max-w-lg text-center mx-auto">
          Ambitious businesses choose Custos Stator to build smarter systems, scale faster, and stay ahead of the competition.
        </p>

          <div className="grid grid-cols-3  items-center justify-center  mx-auto md:w-3/5 cursor-pointer">
          {logos.map((logo, i) => (
            <div key={i} className="p-4 md:p-20">
              <Image
                priority
                src={logo.image}
                width={500}
                height={500}
                alt="logo"
                className="w-full h-auto max-w-full rounded-lg"
              />
            </div>
          ))}
        </div>

        <div
          className={cn(
            "flex items-center justify-center text-xl xl:text-2xl pt-10 md:pt-0 pb-4  px-8  text-center text-white  ",
            font.className
          )}
        >
          &quot;We got rid of nearly a dozen different tools because of what
         Custos Stator does for us.&quot;
        </div>

        <div className="items-center flex justify-center flex-col text-white rounded-3xl">
          <Image
            src="/images/admin.jpeg"
            alt="logo"
            width={1000}
            height={1000}
            className="pt-2 xl:pt-0  w-10 xl:w-14 "
          />

          <div className=" text-center">
            <div className="text-sm  font-medium pt-4">Kiriinya Tehillah</div>
            <div className="text-sm font-semibold text-orange-300">CEO, Kirhillah & Shannah</div>
          </div>
        </div>

        </div>
        </div>
     );
}
 
export default Brands;