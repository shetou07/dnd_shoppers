import React from 'react';
import { Star, Shield, Globe2 } from 'lucide-react';
import { Feature } from '../types';
import FadeIn from './FadeIn';

const features: Feature[] = [
  {
    title: "Authentic Products",
    description: "We only source from official stores and authorized retailers in Europe, ensuring you get genuine high-quality items.",
    icon: Star
  },
  {
    title: "Secure & Insured",
    description: "Your peace of mind matters. Every package is fully insured from the moment of purchase until it reaches your hands in Uganda.",
    icon: Shield
  },
  {
    title: "Any Store, Any Item",
    description: "Can't find what you're looking for? Just send us a link or image. If it's for sale in Europe, we can get it for you.",
    icon: Globe2
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-gray-50 dark:bg-aura-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-black text-aura-black dark:text-aura-white mb-6 tracking-tight">WHY CHOOSE US</h2>
            <p className="text-aura-slate max-w-2xl mx-auto text-lg">
              We bridge the gap between European markets and Ugandan consumers with reliability and speed.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 150} className="h-full">
                <div
                  className="group p-8 rounded-3xl bg-aura-white dark:bg-aura-navy border border-aura-silver dark:border-aura-slate/20 hover:border-aura-navy/20 dark:hover:border-aura-slate transition-all duration-500 hover:shadow-2xl h-full flex flex-col shadow-lg dark:shadow-none"
                >
                <div className="w-14 h-14 rounded-xl bg-aura-black dark:bg-aura-white flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <feature.icon className="w-6 h-6 text-aura-white dark:text-aura-black" />
                </div>
                <h3 className="text-xl font-bold text-aura-black dark:text-aura-white mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-aura-slate dark:text-aura-silver leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;