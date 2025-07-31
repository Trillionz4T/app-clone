import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


const FAQS = () => {
    return ( 
        <div className=" mt-10 md:py-10 bg-[#f6f5f4] w-full
        rounded-3xl
        
        ">
          <div className=" p-10 md:p-4 md:px-20">
            <div className="text-3xl md:text-7xl font-bold text-black">
              Have questions ?
            </div>
            <div className="  font-semibold text-3xl md:text-6xl text-gradient bg-gradient-to-r from-emerald-600 to-blue-300 bg-clip-text text-transparent">
              Get answers.
            </div>
            <Accordion type="single" collapsible>
    <AccordionItem value="item-1">
      <AccordionTrigger>What is Custos Stator?</AccordionTrigger>
      <AccordionContent>
        <p className="text-gray-700">
             Custos Stator is a creative and tech-driven agency that helps businesses streamline, grow, and stand out through expert web design, development, and social media marketing. We specialize in building custom admin dashboards, converting websites, and digital strategies that drive real business results.
        </p>     
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>How to start ?</AccordionTrigger>
      <AccordionContent>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Reach out via our contact form or WhatsApp.</li>
            <li>We&apos;ll schedule a free discovery call to understand your needs.</li>
            <li>You&apos;ll receive a custom proposal tailored to your goals.</li>
            <li>Once approved, we kick off your project — fast, focused, and fully aligned with your vision.</li>
        </ul>
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-3">
      <AccordionTrigger>
    Pricing ?
      </AccordionTrigger>
      <AccordionContent>
         <p className="text-gray-700">
            Our pricing is flexible and tailored to each project&apos;s scope and goals.
We offer transparent, value-driven packages.Let&apos;s talk 
         </p>   
      </AccordionContent>
    </AccordionItem>
  
    <AccordionItem value="item-4">
      <AccordionTrigger>
    Support ?
        </AccordionTrigger>
      <AccordionContent>
         <p className="text-gray-700">We offer :</p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li> <span className="font-semibold">Ongoing support & maintenance</span> after project delivery</li>
            <li> <span className="font-semibold">Priority assistance</span> for premium clients</li>
            <li> <span className="font-semibold">Dedicated communication</span> via WhatsApp, email, or client portal</li>
        </ul>
         <p className="text-gray-700">We&apos;re here when you need us — even after launch.</p>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
  
  
          </div>
        </div> 

    );
}
 
export default FAQS;