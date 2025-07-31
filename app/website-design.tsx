'use client'

import Image from "next/image";

const WebsiteDesign = () => {
    return ( 
        <div>
           <div className="p-4 mx-auto relative z-10 w-full pt-10 md:pt-20 px-2">
               <div className="text-2xl pb-5 md:text-7xl px-6 text-center text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-sky-100 bg-opacity-50">
               <h1>Empowering Your Vision.<br/> Elevating Your Business.</h1>
               </div>
               <p className="mt-4 font-normal max-w-lg mx-auto px-4 text-lg md:text-2xl text-center text-slate-300">
               Creating, designing and developing websites that work for your business.
               </p>
           </div>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10">
    <div className="grid gap-4">
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz1.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz3.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz4.jpg" alt="image gallery picture"/>
        </div>
    </div>
    <div className="grid gap-4">
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz5.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz7.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz9.jpg" alt="image gallery picture"/>
        </div>
    </div>
    <div className="grid gap-4">
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz10.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz13.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz17.jpg" alt="image gallery picture"/>
        </div>
    </div>
    <div className="grid gap-4">
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz18.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz19.jpg" alt="image gallery picture"/>
        </div>
        <div>
            <Image
            width={500}
            height={500}
            priority
            className="h-auto max-w-full rounded-lg" src="/images/biz20.jpg" alt="image gallery picture"/>
        </div>
    </div>
    </div>

        </div>
     );
}
 
export default WebsiteDesign;
