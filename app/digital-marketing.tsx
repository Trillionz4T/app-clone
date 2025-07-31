'use client'

import Image from "next/image";


const stores = [
  {
    image: "/images/biz14.jpeg",
    quote: "We now track every project, team activity, and budget in real time — no more confusion or scattered tools. It’s streamlined our entire operation.",
    name: "James Mwangi,",
  },
  {
    image: "/images/biz15.jpeg",
    quote:
      "We needed a sleek, scalable dashboard to monitor user activity, subscriptions, and KPIs — Custos Stator absolutely nailed it. Our internal team now makes faster decisions backed by real-time data.",
    name: "Linda Okello",
  },

  {
    image: "/images/biz16.jpeg",
    quote:
      "Thanks to Custos Stator’s dashboard, we have complete visibility into our orders, inventory, and customer trends. Everything’s in one place, and it’s incredibly easy to use. It’s saved us hours every week.",
    name: "Miguel Martinez",
  },
];


const DigitalMarketing = () => {
    return ( 
        <div>
              <section
      className=" mt-10 md:py-10 bg-[#f6f5f4] w-full
    rounded-3xl
  
  "
    >
      <div className=" p-4   mx-auto relative z-10  w-full ">
        <div className="text-4xl py-10 md:pb-8 md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-500 bg-opacity-50">
          Track, Manage, and Scale —<br /> All in One Place. 
        </div>

        <p className="mt-4 text-lg font-normal  text-neutral-800 max-w-lg text-center mx-auto">
          At Custos Stator, we craft intuitive, fully customized admin dashboards that help businesses monitor operations, manage data, and make faster, smarter decisions — all from a single powerful interface.
        </p>
        <div className="md:flex items-center justify-center  px-10 ">
          {stores.map((store, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center mt-10 md:w-2/3 mx-auto"
            >
              <div className="flex flex-col items-center justify-center ">
                <Image
                  src={store.image}
                  alt="shopify store"
                  width={400}
                  height={400}
                  className="rounded-lg mx-auto"
                />
                <p className="text-neutral-800 font-bold text-lg mt-4 text-center ">
                  &quot;{store.quote}&quot;
                </p>
                <p className="text-neutral-800 font-bold text-lg mt-4">
                  {" "}
                  - {store.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
        </div>
     );
}
 
export default DigitalMarketing;