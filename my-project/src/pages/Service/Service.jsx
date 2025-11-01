import React from "react";
import { BarChart3, Settings, DollarSign, Wrench, Leaf, FileText, Home, MapPin } from "lucide-react";

const benefits = [
  {
    icon: <BarChart3 className="w-10 h-10 text-white" />,
    title: "Long-Term Asset Appreciation",
  },
  {
    icon: <Settings className="w-10 h-10 text-white" />,
    title: "Flexibility & Customization",
  },
  {
    icon: <DollarSign className="w-10 h-10 text-white" />,
    title: "Passive Income Opportunities",
  },
  {
    icon: <Wrench className="w-10 h-10 text-white" />,
    title: "Low Maintenance Costs",
  },
  {
    icon: <Leaf className="w-10 h-10 text-white" />,
    title: "Enhanced Lifestyle And Privacy",
  },
  {
    icon: <FileText className="w-10 h-10 text-white" />,
    title: "Tax Benefits",
  },
  {
    icon: <Home className="w-10 h-10 text-white" />,
    title: "Legacy & Inheritance",
  },
  {
    icon: <MapPin className="w-10 h-10 text-white" />,
    title: "Strategic Location Benefits",
  },
];


function Service(){
    return(
        <>
            <section className="bg-[#D4B319] text-white py-16 px-6 sm:px-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Benefits Of Owning <br className="sm:hidden" /> Land Or Villas
        </h2>
        <p className="text-base sm:text-lg text-white/90 mb-12 max-w-3xl mx-auto">
          Owning land or villas is not just about acquiring property—it's about securing your future,
          enhancing your lifestyle, and creating opportunities for growth. Here’s why investing in land
          or villas is a smart choice:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-[#C7A718] rounded-2xl py-10 px-4 flex flex-col items-center justify-center text-center shadow-md hover:bg-[#B69715] transition-all duration-300"
            >
              <div className="bg-[#DABE17]/60 p-4 rounded-full mb-4">{benefit.icon}</div>
              <p className="text-lg font-medium text-white">{benefit.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
        </>
    );
};
export default Service;

