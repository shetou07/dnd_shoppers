import React from 'react';
import { Link, ShoppingBag, Package, Truck, ChevronRight } from 'lucide-react';
import { Step } from '../types';
import FadeIn from './FadeIn';

const steps: Step[] = [
  {
    id: 1,
    title: "Share Your Find",
    description: "Paste a link or upload an image of the item you want from any store.",
    icon: Link
  },
  {
    id: 2,
    title: "We Shop For You",
    description: "Our team purchases your items directly from European stores.",
    icon: ShoppingBag
  },
  {
    id: 3,
    title: "Quality Check",
    description: "We inspect and securely package your items for international shipping.",
    icon: Package
  },
  {
    id: 4,
    title: "Delivered to Uganda",
    description: "Fast, reliable shipping right to your doorstep in 7-14 days.",
    icon: Truck
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-aura-white dark:bg-aura-black relative overflow-hidden transition-colors duration-500">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <FadeIn delay={0}>
            <span className="text-aura-slate font-semibold tracking-widest uppercase text-xs">Simple Process</span>
            <h2 className="text-3xl md:text-5xl font-black text-aura-black dark:text-aura-white mt-4 mb-4 tracking-tight">HOW IT WORKS</h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative group">
              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-[1px] bg-aura-silver dark:bg-aura-navy -z-10">
                  <div className="absolute right-0 -top-2 text-aura-slate transition-transform duration-500 group-hover:translate-x-1">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              )}

              <FadeIn delay={index * 150} direction="up" className="h-full">
                <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-aura-white dark:bg-aura-navy border border-aura-silver dark:border-aura-slate/20 hover:border-aura-navy/30 dark:hover:border-aura-slate transition-all duration-500 hover:transform hover:-translate-y-2 h-full shadow-lg hover:shadow-xl dark:shadow-none">
                  <div className="w-16 h-16 rounded-2xl bg-aura-silver/20 dark:bg-aura-black border border-aura-silver dark:border-aura-slate/30 flex items-center justify-center mb-8 shadow-inner group-hover:bg-aura-black dark:group-hover:bg-aura-white transition-colors duration-500">
                    <step.icon className="w-6 h-6 text-aura-navy dark:text-aura-white group-hover:text-aura-white dark:group-hover:text-aura-black transition-colors duration-500" />
                  </div>
                  
                  <div className="absolute top-4 right-4 text-4xl font-black text-aura-silver dark:text-aura-black select-none -z-10 text-opacity-50 dark:text-opacity-50 transition-opacity duration-500 group-hover:text-opacity-80">
                    0{step.id}
                  </div>

                  <h3 className="text-xl font-bold text-aura-navy dark:text-aura-white mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-aura-slate dark:text-aura-silver leading-relaxed text-sm font-medium">{step.description}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;