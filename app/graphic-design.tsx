'use client'

import { motion } from "framer-motion";
import { ThreeDCardExample } from "./snippets/3d-card-snippet";
import DirectionAwareExample from "./snippets/direction-aware-snippet";

const GraphicDesign = () => {
    return ( 
        <div>
             <div className="p-4 mx-auto relative z-10 w-full pt-10 md:pt-20 px-2">
               <div className="text-2xl pb-5 md:text-7xl px-6 text-center text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-sky-100 bg-opacity-50">
               <h1>Graphic Design<br/></h1>
               </div>
               <p className="mt-4 font-normal max-w-lg mx-auto px-4 text-lg md:text-2xl text-center text-slate-300">
               we create stunning visuals for your brand that captivate and engage your audience. <br />
               </p>
            <div className="items-center md:flex justify-center md:mx-auto md:space-x-10">
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} className="md:px-0 px-10">
            <ThreeDCardExample />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} className="md:px-0 md:pt-0.5 px-10">
            <DirectionAwareExample />
            </motion.div>

            </div>


           </div>
        </div>
     );
}
 
export default GraphicDesign;