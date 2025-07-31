'use client';

import { CardHoverEffectExample } from "./snippets/card-hover-effect-snippet";

const Services = () => {
    return ( 
        <div className="max-w-5xl mx-auto py-20">
              
        <div className="text-2xl py-15 md:text-7xl px-6 text-center text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-sky-100 bg-opacity-50">
          Streamline Your Business With Custos Stator<br />  
        </div>

        <p className="pb-15 md:text-2xl mt-4 text-lg font-normal  text-slate-300 max-w-lg text-center mx-auto">
          Custos Stator simplifies your operations and accelerates growth with expert web design, development, and social media marketing — all in one place.
        </p>
       
        <CardHoverEffectExample />

        </div>
     );
}
 
export default Services;